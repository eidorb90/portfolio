import { useEffect, useState } from "react"
import type {StarType, MeteorType} from "../lib/types"



export const StarBackground = () => {



    // id, size, x, y, opacity, animation duration
    const [stars, setStars] = useState<StarType[]>()
    const [meteors, setMeteors] = useState<MeteorType[]>()

    useEffect(() => {
        generateStars();
        generateMeteors();

        const handleResize = () => {
            generateStars();
        }

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize)
    }, [])


    const generateStars = () => {
        const numberOfStars = Math.floor((window.innerWidth * window.innerHeight) / 10000);
        const newStars: StarType[] = []

        for (let i = 0; i < numberOfStars; i++) {
            let newStar: StarType = {
                id: i,
                size: Math.random() * 3 + 1,
                x: Math.random() * 100,
                y: Math.random() * 100,
                opacity: Math.random() * 0.5 + 0.5,
                animationDuration: Math.random() * 4 + 2,
            }
            newStars.push(newStar)
        }

        setStars(newStars)
    }

    const generateMeteors = () => {
        const numberOfMeteors = 4;
        const newMeteors: MeteorType[] = []

        for (let i = 0; i < numberOfMeteors; i++) {
            let size = Math.random() * 2 + 1

            let newMeteor: MeteorType = {
                id: i,
                size: size,
                x: Math.random() * 100,
                y: Math.random() * 20,
                delay: Math.random() * 1 + 9,
                animationDuration: (size * 2) + Math.random(),
            }

            newMeteors.push(newMeteor)
        }

        setMeteors(newMeteors)
    }




return (
    <>
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {stars?.map((star) => (
                <div key={star.id} className="star animate-pulse-subtle" style={{
                    width: star.size + "px",
                    height: star.size + "px",
                    left: star.x + "%",
                    top: star.y + "%",
                    opacity: star.opacity,
                    animationDuration: star.animationDuration + "s"
                }} />
            ))}
            {meteors?.map((meteor) => (
                <div key={meteor.id} className="meteor animate-meteor" style={{
                    width: meteor.size * Math.floor(Math.random() * 20 + 30) + "px",
                    height: meteor.size * Math.floor(Math.random() * 1 + 1.5) + "px",
                    left: meteor.x + "%",
                    top: meteor.y + "%",
                    animationDelay: meteor.delay,
                    animationDuration: meteor.animationDuration + "s"
                }} />
            ))}
        </div>
    </>
);
}