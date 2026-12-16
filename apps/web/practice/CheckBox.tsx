import { useState } from "react"

const CheckBox = () => {

    const [showAvailableOnly, setShowAvailableOnly] = useState(false)

    return (
        <label className="flex items-center">
            <input 
                type="checkbox"
                checked={showAvailableOnly}
                onChange={(event) => setShowAvailableOnly(event.target.checked)}
            />
            <span>Show available products only</span>
        </label>
    )
}

export default CheckBox