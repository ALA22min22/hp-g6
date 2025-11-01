import React from 'react';
import Header from '../component/Header';
import LatesNews from '../component/LatesNews';
import NavBar from '../component/NavBar';
import LeftAside from '../component/HomeLayout/LeftAside';
import { Outlet } from 'react-router';
import RightAside from '../component/HomeLayout/RightAside';

const Home = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto my-5'>
                    <LatesNews></LatesNews>
                </section>
                <section className='w-11/12 mx-auto my-5'>
                    <NavBar></NavBar>
                </section>
            </header>

            <main className='w-11/12 mx-auto  grid grid-cols-12 gap-5'>
               
                <aside className='col-span-3 h-fit sticky top-0'>
                    <LeftAside></LeftAside>
                </aside>
                <section className="middle col-span-6">
                    <Outlet></Outlet>
                </section>
                <aside className='col-span-3 h-fit sticky top-0'>
                    <RightAside></RightAside>
                </aside>

            </main>
        </div>
    );
};

export default Home;