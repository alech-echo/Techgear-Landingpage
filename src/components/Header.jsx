import React, { useState } from 'react';
import Button from "./Button";
import Container from "./Container";

function Header() {
    const [selectedItem, setSelectedItem] = useState("Home");

    const menuItems = [
        "Home", "Products", "Services", "Members", "Contacts"
    ];

    return (
        <>
            <nav className="inset-0 h-20 sticky backdrop-blur-xl w-full z-50 shadow-lg shadow-black/50 ">
                <Container className="flex justify-between h-full items-center">
                    <h1 className="font-bold text-2xl text-primary">TechGear</h1>
                    <ul className="flex justify-center items-center h-full"> {/* h-full ajouté ici */}
                        {menuItems.map((menuItem, index) => (
                            <li
                                key={index}
                                className={`
                                    uppercase text-sm font-bold mx-5 h-full flex items-center
                                    cursor-pointer transition-all duration-200 ease-in-out
                                    
                                    ${selectedItem === menuItem
                                        ? 'text-primary border-b-2 border-primary opacity-100'
                                        : 'opacity-60 hover:opacity-100 hover:text-primary'
                                    }
                                `}
                                // 2. Mettre à jour l'état au clic
                                onClick={(e) => {e.stopPropagation(); setSelectedItem(menuItem)}}
                            >
                               <a href={`#${menuItem.toLowerCase()}`}>{menuItem}</a> 
                            </li>
                        ))}
                        <div className="mx-5">
                            <Button>
                                SIGN
                            </Button>
                        </div>
                    </ul>
                </Container>
            </nav>
        </>
    )
}

export default Header;