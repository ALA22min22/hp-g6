import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../component/HomeLayout/NewsCard';

const ChetagoryNews = () => {

    const [cetagoryNews, setCetagoryNews] = useState([]);

    const obj = useParams();   // eta die dynamic Id / path gulake call kora hoy.. usePrams() die. jokhoni /etc/:id bebohar korbo tokhon setake pawar jonno nirdisto component e oi dynamic id take call korar jonno usePrams() bebohar korte hobe.
    const loader = useLoaderData(); //child route er loader data ke nie ashlam

    const convertObj = parseInt(obj.id);
    const id = convertObj;
    // console.log(id, loader)

    useEffect(() => {
        if (id == '0') {
            setCetagoryNews(loader)
            return;
        }
        else if (id == '1') {
            const filterData = loader.filter(news => news.others.is_today_pick === true)
            setCetagoryNews(filterData);
        }
        else {

            const filterData = loader.filter(news => news.category_id === id)
            setCetagoryNews(filterData)
        }


    }, [loader, id])

    return (
        <div>
            <div className='flex justify-between items-center'>
                <h3 className='font-bold'>Total <span className='text-secondary'>{cetagoryNews.length}</span> News Found</h3>
                {/* <h3 className='font-bold'>ChetagoryNo: <span className='text-secondary'>{id}</span></h3> */}
            </div>

            <div className='grid grid-cols-1 gap-5 '>
                {
                    cetagoryNews.map(data=> <NewsCard key={data.id} data={data}></NewsCard> )
                }
            </div>

        </div>
    );
};

export default ChetagoryNews;