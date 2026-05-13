import { useState, type ChangeEvent, type FC, type MouseEvent } from "react";

export const Create: FC = () => {
    const [colors, setColors] = useState<string[]>([]);
    const [selectedColor, setSelectedColor] = useState<string>('#000000');
    const handleColorChange = (event: ChangeEvent<HTMLInputElement>) => {
        const newColor = event.target.value;
        setSelectedColor(newColor);
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!colors.includes(selectedColor)) {
            setColors([...colors, selectedColor]);
        }
    }

    const handleColorRemove = (e: MouseEvent<HTMLLIElement>) => {
        const colorToRemove = e.currentTarget.textContent;
        console.log('Color to remove:', colorToRemove);
        if (colorToRemove) {
            setColors(colors.filter(color => color !== colorToRemove));
        }
    }
    return (
        <div>
            <h1>Create Page</h1>
            <form onSubmit={handleSubmit}>
                <input name="colorPicker" type="color" onChange={handleColorChange} />
            <button type="submit">Submit</button>
            </form>
            <div>
                <h2>Selected Colors:</h2>
                <ul>
                    {colors.map((color, index) => (
                        <li onDoubleClick={handleColorRemove} key={index} style={{ backgroundColor: color, color: '#fff', minWidth: '50px', minHeight: '50px', display: 'inline-block', margin: '5px', textAlign: 'center', padding: '16px', borderRadius: '8px' }}>{color}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}