import { useEffect, useState, type ChangeEvent } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './photo-collection.css';

const DATABASE_NAME = 'kauwebapp-photo-collection';
const STORE_NAME = 'photos';
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const SUPPORTED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

interface StoredPhoto {
    id: string;
    name: string;
    createdAt: number;
    blob: Blob;
}

function openPhotoDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DATABASE_NAME, 1);

        request.onupgradeneeded = () => {
            request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error('Could not open photo storage.'));
    });
}

async function withPhotoStore<T>(
    mode: IDBTransactionMode,
    operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
    const database = await openPhotoDatabase();

    return new Promise((resolve, reject) => {
        const transaction = database.transaction(STORE_NAME, mode);
        const request = operation(transaction.objectStore(STORE_NAME));
        let result: T;
        let settled = false;

        const fail = (error: DOMException | null) => {
            if (!settled) {
                settled = true;
                database.close();
                reject(error ?? new Error('Could not access locally stored photos.'));
            }
        };

        request.onsuccess = () => {
            result = request.result;
        };
        request.onerror = () => fail(request.error);
        transaction.oncomplete = () => {
            if (!settled) {
                settled = true;
                database.close();
                resolve(result);
            }
        };
        transaction.onerror = () => fail(transaction.error);
        transaction.onabort = () => fail(transaction.error);
    });
}

function StoredPhotoCard({ photo, onRemove, disabled }: {
    photo: StoredPhoto;
    onRemove: (id: string) => void;
    disabled: boolean;
}) {
    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        let isMounted = true;
        const url = URL.createObjectURL(photo.blob);
        queueMicrotask(() => {
            if (isMounted) setImageUrl(url);
        });

        return () => {
            isMounted = false;
            URL.revokeObjectURL(url);
        };
    }, [photo.blob]);

    return (
        <article className="photo-card">
            {imageUrl && <img className="photo-card__image" src={imageUrl} alt={photo.name} />}
            <div className="photo-card__footer">
                <span className="photo-card__name" title={photo.name}>{photo.name}</span>
                <button
                    className="photo-card__remove"
                    type="button"
                    onClick={() => onRemove(photo.id)}
                    disabled={disabled}
                    aria-label={`Remove ${photo.name}`}
                >
                    Remove
                </button>
            </div>
        </article>
    );
}

function PhotoCollection() {
    const [photos, setPhotos] = useState<StoredPhoto[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        let isMounted = true;

        withPhotoStore<StoredPhoto[]>('readonly', (store) => store.getAll())
            .then((storedPhotos) => {
                if (isMounted) setPhotos(storedPhotos.sort((a, b) => b.createdAt - a.createdAt));
            })
            .catch((storageError: unknown) => {
                if (isMounted) {
                    setError(storageError instanceof Error ? storageError.message : 'Could not load locally stored photos.');
                }
            })
            .finally(() => {
                if (isMounted) setIsLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files ?? []);
        event.target.value = '';
        if (files.length === 0) return;

        setError('');
        setMessage('');
        const validFiles = files.filter((file) => SUPPORTED_TYPES.has(file.type) && file.size <= MAX_FILE_SIZE);
        const rejectedCount = files.length - validFiles.length;

        if (rejectedCount > 0) {
            setError(`${rejectedCount} file${rejectedCount === 1 ? ' was' : 's were'} skipped. Choose JPEG, PNG, WebP, or GIF images up to 10 MB each.`);
        }

        if (validFiles.length === 0) return;

        setIsSaving(true);
        let savedCount = 0;
        const id = uuidv4();
        try {
            for (const file of validFiles) {
                const photo: StoredPhoto = {
                    id: id,
                    name: file.name,
                    createdAt: Date.now(),
                    blob: file,
                };
                await withPhotoStore<IDBValidKey>('readwrite', (store) => store.put(photo));
                savedCount += 1;
            }

            const storedPhotos = await withPhotoStore<StoredPhoto[]>('readonly', (store) => store.getAll());
            setPhotos(storedPhotos.sort((a, b) => b.createdAt - a.createdAt));
            setMessage(`${validFiles.length} photo${validFiles.length === 1 ? '' : 's'} saved on this device.`);
        } catch (storageError) {
            setError(storageError instanceof Error ? storageError.message : 'Could not save your photos on this device.');
            if (savedCount > 0) {
                try {
                    const storedPhotos = await withPhotoStore<StoredPhoto[]>('readonly', (store) => store.getAll());
                    setPhotos(storedPhotos.sort((a, b) => b.createdAt - a.createdAt));
                    setMessage(`${savedCount} photo${savedCount === 1 ? '' : 's'} saved before the error.`);
                } catch {
                    setError('Some photos may have been saved, but the updated collection could not be loaded. Reload the page to check.');
                }
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleRemove = async (id: string) => {
        setError('');
        setMessage('');
        setIsSaving(true);

        try {
            await withPhotoStore<undefined>('readwrite', (store) => store.delete(id));
            setPhotos((currentPhotos) => currentPhotos.filter((photo) => photo.id !== id));
            setMessage('Photo removed from this device.');
        } catch (storageError) {
            setError(storageError instanceof Error ? storageError.message : 'Could not remove this photo.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <section className="photo-collection" aria-labelledby="photo-collection-title">
            <div className="photo-collection__intro">
                <p className="photo-collection__eyebrow">From your farm</p>
                <h2 id="photo-collection-title">Share your field photos</h2>
                <p>Add images of your crops and fields. They stay in this browser on this device for now.</p>
            </div>

            <label className="photo-collection__upload">
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    onChange={handleUpload}
                    disabled={isLoading || isSaving}
                />
                <span className="photo-collection__upload-icon" aria-hidden="true">+</span>
                <span className="photo-collection__upload-title">{isSaving ? 'Saving photos…' : 'Choose photos'}</span>
                <span className="photo-collection__upload-hint">JPEG, PNG, WebP, or GIF · up to 10 MB each</span>
            </label>

            {error && <p className="photo-collection__feedback photo-collection__feedback--error" role="alert">{error}</p>}
            {message && <p className="photo-collection__feedback" role="status">{message}</p>}

            {isLoading ? (
                <p className="photo-collection__empty" role="status">Loading photos saved on this device…</p>
            ) : photos.length > 0 ? (
                <div className="photo-collection__grid">
                    {photos.map((photo) => (
                        <StoredPhotoCard key={photo.id} photo={photo} onRemove={handleRemove} disabled={isSaving} />
                    ))}
                </div>
            ) : (
                <p className="photo-collection__empty">Your photos will appear here after you add them.</p>
            )}
        </section>
    );
}

export default PhotoCollection;
