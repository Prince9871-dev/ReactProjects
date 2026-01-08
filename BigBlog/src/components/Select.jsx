import React, {useId} from 'react'

function Select({
    options,
    label,
    className="",
    ...props
}, ref) {
    const id = useId()
  return (
    <div className='w-full'>
        {label && <label htmlFor={id} className=''></label>}
        <select
        {...props}
        id={id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
        >
            
            {options?.map((option) => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
        </select>
    </div>
  )
}
//Wraps the component in forwardRef → so you can pass refs from parent directly to the <select>.
export default React.forwardRef(Select)

// For each item:
// Creates an <option> element.
// key={option} → unique React key (safe because values are unique strings).
// value={option} → actual value submitted in forms.
// {option} → visible text in the dropdown.