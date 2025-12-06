import type { ProjectType } from "../lib/types"

const projects: ProjectType[] = [
    {
        id: 1,
        image: "",
        title: "",
        description: "",
        tags: [""],
        demoUrl: "#",
        githubUrl: ""
    }
]

export const ProjectSection = () => {


    return (
        <section id="projects">
            <div className="py-24 px-4 relative">
                <div className="container mx-auto max-w-xl">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                        Featured <span className="text-primary"> Projects </span>
                    </h2>

                    <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                        Here are some of my recent projects. Each of which was carefully
                        crafted with attention to detail, performance, and user experience.

                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, key) => (
                            <div key={key} className="group bg-card rounded-large overflow-hidden shadow-xs card-hover">
                                <div className="h-48 overflow-hidden">
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}