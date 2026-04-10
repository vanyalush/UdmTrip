import { useState } from 'react'
import {constsRoutes} from "../components/constsRoutes.js";

export function useRouteFilter() {
    const [result, setResult] = useState(null)
    const [filtered, setFiltered] = useState([])
    const [noResults, setNoResults] = useState(false)

    const findRoute = (form) => {
        const matched = constsRoutes.filter(route => {
            const daysMatch =
                form.days === '3+' ? route.duration >= 3 : route.duration === Number(form.days)

            const budgetMatch =
                form.budget === 'не важен' ||
                route.budget.toLowerCase() === form.budget.toLowerCase()

            const carMatch =
                !route.hasCar || form.hasCar === true

            const kidsMatch =
                form.company !== 'с семьёй' || route.kidsOk

            const petsMatch =
                !form.withPets || route.petsOk

            const interestsMatch =
                form.interests.length === 0 ||
                form.interests.some(i =>
                    route.categories.some(c =>
                        c.toLowerCase() === i.toLowerCase()
                    )
                )

            return daysMatch && budgetMatch && carMatch && kidsMatch && petsMatch && interestsMatch
        })

        setFiltered(matched)

        if (matched.length === 0) {
            setNoResults(true)
            setResult(null)
        } else {
            setNoResults(false)
            pickRandom(matched)
        }
    }

    const pickRandom = (list = filtered) => {
        const random = list[Math.floor(Math.random() * list.length)]
        setResult(random)
    }

    return { result, findRoute, pickRandom, noResults }
}