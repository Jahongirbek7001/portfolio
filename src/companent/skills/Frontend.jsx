import React from "react";

const dataSkill = [
    { name: 'HTML', level: 'Intermediate' },
    { name: 'CSS', level: 'Intermediate' },
    { name: 'TailwindCss', level: 'Intermediate' },
    { name: 'Bootstrap', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'TypeScript', level: 'Normal' },
    { name: 'React', level: 'Intermediate' },
    { name: 'NextJs', level: 'Intermediate' },
    { name: 'GitHub', level: 'Normal' },
    { name: 'PHP', level: 'Normal' },
    { name: 'NodeJs', level: 'Normal' },
    { name: 'SQL', level: 'Intermediate' }
]

const Frontend = () => {
    return (
        <>
            <div className="skills_content">
                <h3 className="skills_title">Frontend developer</h3>

                <div className="skills_box">
                    <div className="skills_group">
                        {
                            dataSkill.map((item, key) => (
                                <div key={key} className=" skills_data">
                                    <img src="https://img.icons8.com/ios/50/guarantee--v1.png" alt="guarantee--v1" className="bx-badge-check" />
                                    <div>
                                        <p className=" name">{item.name}</p>
                                        <span>{item.level}</span>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    {/* <div className="skills_data">
                            <img width="40" height="30" className="bx-badge-check" src="https://img.icons8.com/ios/50/guarantee--v1.png" alt="guarantee--v1" />

                            <div>
                                <h3 className="skills_name">HTML</h3>
                                <span className="skills_level">Intermediate</span>
                            </div>
                        </div> */}
                </div>
            </div>
        </>
    )
}

export default Frontend;