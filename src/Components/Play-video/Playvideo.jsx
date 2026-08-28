import React from 'react'
import './Play-video.css'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import user_profile from '../../assets/user_profile.jpg'
const Playvideo = () => {
  return (
    <div className="play-video">
        <video src={video1} controls autoplay muted></video>
        <h3>Best youtube channel to learn web development</h3>
        <div className = "play-video-info">
            <p>1525 views &bull; 2 days ago</p>
            <div>
                <span><img src={like} alt=""/>125</span>
                <span><img src={dislike} alt=""/>2</span>
                <span><img src={share} alt=""/>Share</span>
                <span><img src={save} alt=""/>Save</span>
            </div>
            <hr/>
            <div className='publisher'>
                <img src={jack} alt=""/>
                <div>
                    <p>GreatStack</p>
                    <span>1M subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-description">
                <p>Channel that makes learning Easy</p>
            </div>
        </div>


    </div>
  )
}

export default Playvideo
