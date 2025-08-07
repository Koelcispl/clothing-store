import React from 'react'
import './News.css';
import news1 from '../../assets/news1.webp';
import news2 from '../../assets/news2.webp';
import news3 from '../../assets/news3.webp';

const newsData = [
  {
    id: 1,
    image: news1, 
    date: "12",
    month: "MAY",
    title: "Who avoids a produces?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incid…",
  },
  {
    id: 2,
    image: news2,
    date: "12",
    month: "MAY",
    title: "Which of undertakes?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incid…",
  },
  {
    id: 3,
    image: news3,
    date: "12",
    month: "MAY",
    title: "Where can I get some?",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incid…",
  },
];


const News = () => {
  return (
        <div className='news-sec'>
            <h1>Our Latest News</h1>
            <hr />
            <div className='news-box'>
                <div className="blog-container">
        {newsData.map((blog) => (
          <div key={blog.id} className="blog-card">
            <div className="blog-img">
              <img src={blog.image} alt={blog.title} />
              <div className="blog-date">
                <span>{blog.date}</span> &nbsp;
                <span>{blog.month}</span>
              </div>
            </div>
            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>
              <a href="#">READ MORE</a>
            </div>
          </div>
        ))}
      </div>
            </div>
        </div>
  )
}

export default News