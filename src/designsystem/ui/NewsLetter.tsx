import { useState } from 'react';
import './newsletter.css';
import TextInput from '../components/TextInput';
import { Form, useNavigate } from 'react-router';
import Button from '../components/Button';

const NewsLetter = () => {

    const navigate = useNavigate();
    const [newsLetterEmail, setNewsLetterEmail] = useState("");

    return (
        <section className='newsletter'>
            <Form method='post' onSubmit={(e) => {
                e.preventDefault();
                navigate('/blog');
            }}>
                <div className='newsletter-form'>
                    <h1 className='newsletter-text'>NewsLetter</h1>
                    <div className="newslettergroup">
                        <div className="newsletter-title">
                            <h2 className='newsletter-title'>Subscribe to our newsletter</h2>
                        </div>
                        <div className="newsletter-email">
                            <TextInput
                                name='email'
                                placeholder='Enter your email'
                                className='md-text-input' />
                        </div>
                        <div className="newsletter-subscription">
                            <Button
                                type='submit'
                                text='Subscribe'
                                className='newsletterbutton'
                                onClick={() => { setNewsLetterEmail("") }} />
                        </div>
                    </div>
                </div>
            </Form>
        </section>
    );
}

export default NewsLetter;
