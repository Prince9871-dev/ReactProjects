import React from "react";

//What it is: a small, reusable button component that lets you pass children (button text/content), customize background/text colors, type, and any extra props (onClick, disabled, etc.)
export default function Button({
    children,
    type = "button",
    bgColor = "bg-blue-600",
    textColor = "text-white",
    className = "",
    ...props
}) {
    return (
        <button className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`} {...props}>
            {children}
        </button>
    );
}