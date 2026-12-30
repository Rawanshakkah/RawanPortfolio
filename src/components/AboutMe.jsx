
import { useEffect, useRef } from 'react';
import profileImg from '../assets/rawan-profile.webp';
import './AboutMe.css';

const AboutMe = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('am-visible');
                    }
                });
            },
            {
                threshold: 0.06,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        const elements = sectionRef.current?.querySelectorAll('.am-reveal');

        elements?.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="about-me"
            className="about-me-section"
            ref={sectionRef}
            aria-label="About Rawan Shaqaqha"
        >
            <div className="am-bg-blob am-blob-1" />
            <div className="am-bg-blob am-blob-2" />

            <div className="container am-outer">
                <div className="am-top-row am-reveal">

                    <div className="am-left">
                        <span className="am-eyebrow">
                            <i className="bx bx-user-circle" />
                            About Me
                        </span>

                        <div className="am-heading-wrapper">
                            <h2 className="am-heading">
                                I'm{' '}
                                <span className="am-name-highlight">
                                    Rawan Shaqaqha
                                </span>
                            </h2>

                            <span className="am-nickname">
                                Software Engineer
                            </span>
                        </div>

                        <p className="am-bio">
                            I am a Computer Engineering graduate from
                            <strong> Yarmouk University</strong>, with a
                            strong interest in <strong>Software Engineering
                            </strong> and a focus on <strong>Backend Development</strong>.
                            I have been developing my backend skills using technologies
                            such as C#, ASP.NET Core, and SQL Server, applying them 
                            through practical projects.
                        </p>

                        <p className="am-bio">
                            I enjoy solving problems, learning new
                            technologies, and applying my knowledge through
                            practical projects. I am continuously working
                            on improving my technical skills and growing
                            as a software engineer.
                        </p>

                        <div className="am-quick-tags">
                            <span className="am-tag">
                                <i className="bx bx-graduation" />
                                Computer Engineering
                            </span>

                            <span className="am-tag">
                                <i className="bx bx-server" />
                                Backend Development
                            </span>

                            <span className="am-tag">
                                <i className="bx bx-code-alt" />
                                Software Engineering
                            </span>

                            <span className="am-tag">
                                <i className="bx bx-world" />
                                Open to Opportunities
                            </span>
                        </div>
                    </div>

                    <div className="am-right">
                        <div className="am-photo-frame">
                            <img
                                src={profileImg}
                                alt="Rawan Shaqaqha"
                                className="am-photo"
                            />

                            <div className="am-photo-badge">
                                <i className="bx bx-code-alt" />
                                <span>Software Engineer</span>
                            </div>

                            <div className="am-photo-deco am-deco-1" />
                            <div className="am-photo-deco am-deco-2" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutMe;
