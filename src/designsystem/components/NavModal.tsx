import { NavLink, useNavigate } from 'react-router';
import './navmodal.css';

const NavModal = (props: { isOpened: boolean; onClose: () => void }) => {

    const navigate = useNavigate();
    const { isOpened, onClose } = props;

    const navigateTo = (path: string) => {
        onClose();
        navigate(path, { replace: true });
    };

    return isOpened ?
        <nav className='navmodal' id='navmodalpopover'>
            <div className="navmodalcontent">
                <div className='nav'>
                    <div className='menu'>
                        <ul className='navlist'>
                            {['Products', 'Services', 'Events', 'Docs', 'Learn', 'Blog', 'Tools'].map((item) => {
                                const path = `/${item.toLowerCase()}`;
                                return (
                                    <li className='navcontainer' key={item}>
                                        <NavLink to={path} className='navitem' onClick={() => navigateTo(path)}>{item}</NavLink>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
        :
        <></>
}

export default NavModal;