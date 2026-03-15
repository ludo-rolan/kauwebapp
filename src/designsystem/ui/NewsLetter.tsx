import React from 'react';
import './newsletter.css';
import TextInput from '../components/TextInput';
import { Form, useNavigate } from 'react-router';
import Button from '../components/Button';

const NewsLetter = () => {

    const navigate = useNavigate();

    return (
        <section className='newsletter'>
            <Form method='post' onSubmit={(e) => {
                e.preventDefault();
                navigate('/blog');
            }}>
                <div className='newsletter-form'>
                    <div className="newsletter-title">
                        <h2 className='newsletter-title'>Subscribe to our newsletter</h2>
                    </div>
                    <div className="newsletter-email">
                        <TextInput name='email' placeholder='Enter your email' />
                    </div>
                    <div className="newsletter-subscription">
                        <Button type='submit' text='Subscribe' onClick={() => { }} />
                    </div>
                </div>
            </Form>
        </section>
    );
}

export default NewsLetter;
