import React, { useRef} from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'
const Testimonials = () => {

    const slider = useRef();
    let tx = 0;
    const slideForward = () => {
        if (tx > -50) {
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    const slideBackward = () => {
        if (tx < 0) {
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    } 
    return (
        <div className='testimonials'>
            <img src={next_icon} className='next-btn' onClick={slideForward}  />
            <img src={back_icon} className='back-btn' onClick={slideBackward} />
            <div className="slider">
                <ul ref={slider}>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>Nishika Chaoudhry</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Edusity has completely transformed the way I learn and engage with my courses. The platform is intuitive and easy to navigate, making it simple to access lectures, assignments, and discussion forums. I especially appreciate the interactive features like live classes and real-time quizzes — they keep me motivated and involved.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>Rahul Kumar</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Edusity has completely transformed the way I learn and engage with my courses. The platform is intuitive and easy to navigate, making it simple to access lectures, assignments, and discussion forums. I especially appreciate the interactive features like live classes and real-time quizzes — they keep me motivated and involved.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>Riya Sharma</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Edusity has completely transformed the way I learn and engage with my courses. The platform is intuitive and easy to navigate, making it simple to access lectures, assignments, and discussion forums. I especially appreciate the interactive features like live classes and real-time quizzes — they keep me motivated and involved.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>Amit Singh</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Edusity has completely transformed the way I learn and engage with my courses. The platform is intuitive and easy to navigate, making it simple to access lectures, assignments, and discussion forums. I especially appreciate the interactive features like live classes and real-time quizzes — they keep me motivated and involved.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials
