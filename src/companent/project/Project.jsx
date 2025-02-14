import React from 'react';
import "../project/Project.css"

const Project = () => {

    return (
        <>
            <section className="project section" id='project'>
                <h2 className="section_title center">Project</h2>
                <span className="section_subtitle">My projects</span>
                <div className='project_container container'>
                    <ul>
                        <li>
                            <a href="https://myvinetki.netlify.app/">www.myvinetki.uz</a>
                            <p className='arrowRightIcon'>&#62;</p>
                        </li>
                        <li>
                            <a href="https://unity-test-project.netlify.app/">Unity test</a>
                            <p className='arrowRightIcon'>&#62;</p>
                        </li>
                        <li>
                            <a href="https://basic-calculator-typescript.netlify.app">Basic calculator</a>
                            <p className='arrowRightIcon'>&#62;</p>
                        </li>
                        <li>
                            <a href="https://essential-vocabulary-game.vercel.app/">Essential</a>
                            <p className='arrowRightIcon'>&#62;</p>
                        </li>
                    </ul>
                </div>
            </section>
        </>
    );
};

export default Project;