import { useState } from "react"
import type { SkillType } from "../lib/types"
import { cn } from "../lib/utils";

const skills: SkillType[] = [

    //Languages
    { name: "Python", level: 80, category: "Language" },
    { name: "Golang", level: 55, category: "Language" },
    { name: "TypeScript", level: 70, category: "Language" },
    { name: "JavaScript", level: 80, category: "Language" },

    // Backend Frameworks
    { name: "Django", level: 60, category: "Backend" },

    // Frontend Frameworks
    { name: "React", level: 70, category: "Frontend" },
    { name: "React-Native", level: 70, category: "Frontend" },
    { name: "HTMX", level: 50, category: "Frontend" },

    // Tools
    { name: "HTML", level: 80, category: "Tool" },
    { name: "CSS", level: 80, category: "Tool" },
    { name: "TailWindCSS", level: 70, category: "Tool" },
    { name: "Linux", level: 80, category: "Tool" },
    { name: "SQL", level: 50, category: "Tool" },
    { name: "VS Code", level: 90, category: "Tool" },
    { name: "Git/Github", level: 80, category: "Tool" },

]

    const skillCatergories = ["All", "Language", "Backend", "Frontend", "Tool"];

export const SkillsSection = () => {

    const [activeCategory, setActiceCategory] = useState<string>("All");
    const filteredSkills = skills.filter(
        (skill) => activeCategory === "All" || skill.category === activeCategory
    );

    return (

        <section id="skills" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    My <span className="text-primary">Skills</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {skillCatergories.map((category, key) => (
                        <button 
                        className={cn(
                            "px-5 py-2 rounded-full transition-color duration-300 capitalize",
                            activeCategory === category ? "bg-primary text-primary-foreground" : "bg-secondary/70 text-foreground hover:bd-secondary"
                            )}
                        key={key}
                        onClick={()=> setActiceCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, key) => (
                        <div key={key} className="bg-card p-6 rounded-lg shadow-xs card-hover">
                            
                            {/* Name */}
                            <div className="text-left mb-4">
                                <h3 className="font-semibold text-lg">{skill.name}</h3>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full bg-secondary/50 rounded-full overflow-hidden">
                                <div 
                                    className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out" 
                                    style={{
                                        width: skill.level + "%"
                                    }}
                                />
                            </div>

                            <div className="text-right mt-1">
                                <span className="text-sm text-muted-foreground">{skill.level}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

    )
}