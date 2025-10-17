import { Button } from 'primereact/button';
import { Sidebar } from 'primereact/sidebar';
import { Badge } from 'primereact/badge';
import { Toast } from 'primereact/toast';
import { useState, useRef } from 'react';

function HomePage() {
    const [cartVisible, setCartVisible] = useState(false);
    const [cart, setCart] = useState([]);
    const toast = useRef(null);

    const foodItems = [
        {
            id: 1,
            name: 'Classic Burger',
            description: 'Juicy beef patty with fresh vegetables',
            price: 12.99,
            image: '🍔',
            category: 'Burgers'
        },
        {
            id: 2,
            name: 'Margherita Pizza',
            description: 'Fresh tomato sauce and mozzarella',
            price: 15.99,
            image: '🍕',
            category: 'Pizza'
        },
        {
            id: 3,
            name: 'Caesar Salad',
            description: 'Crispy romaine with parmesan and croutons',
            price: 9.99,
            image: '🥗',
            category: 'Salads'
        },
        {
            id: 4,
            name: 'French Fries',
            description: 'Golden crispy fries with sea salt',
            price: 4.99,
            image: '🍟',
            category: 'Sides'
        },
        {
            id: 5,
            name: 'Chocolate Shake',
            description: 'Creamy chocolate milkshake',
            price: 5.99,
            image: '🥤',
            category: 'Drinks'
        }
    ];

    const addToCart = (item) => {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            setCart(cart.map(cartItem =>
                cartItem.id === item.id
                    ? { ...cartItem, quantity: cartItem.quantity + 1 }
                    : cartItem
            ));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }

        toast.current.show({
            severity: 'success',
            summary: 'Added to Cart',
            detail: `${item.name} added to your cart`,
            life: 2000
        });
    };

    const removeFromCart = (itemId) => {
        setCart(cart.filter(item => item.id !== itemId));
    };

    const updateQuantity = (itemId, quantity) => {
        if (quantity === 0) {
            removeFromCart(itemId);
        } else {
            setCart(cart.map(item =>
                item.id === itemId ? { ...item, quantity } : item
            ));
        }
    };

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    };

    const cartFooter = (
        <div className="flex flex-column gap-3">
            <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>${getTotalPrice()}</span>
            </div>
            <Button
                label="Checkout"
                icon="pi pi-credit-card"
                className="p-button-success"
                disabled={cart.length === 0}
            />
        </div>
    );

    const cartContent = (
        <div className="flex flex-column gap-4">
            {cart.length === 0 ? (
                <div className="text-center p-4 text-gray-500">
                    <i className="pi pi-shopping-cart text-4xl mb-2"></i>
                    <p>Your cart is empty</p>
                </div>
            ) : (
                cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center p-3 border-round surface-50">
                        <div className="flex align-items-center gap-3">
                            <span className="text-2xl">{item.image}</span>
                            <div>
                                <div className="font-bold">{item.name}</div>
                                <div className="text-sm text-gray-600">${item.price}</div>
                            </div>
                        </div>
                        <div className="flex align-items-center gap-2">
                            <Button
                                icon="pi pi-minus"
                                className="p-button-text p-button-sm"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            />
                            <span className="font-bold min-w-2rem text-center">{item.quantity}</span>
                            <Button
                                icon="pi pi-plus"
                                className="p-button-text p-button-sm"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            />
                            <Button
                                icon="pi pi-trash"
                                className="p-button-text p-button-danger p-button-sm ml-2"
                                onClick={() => removeFromCart(item.id)}
                            />
                        </div>
                    </div>
                ))
            )}
        </div>
    );

    return (
        <>
            <Toast ref={toast} />

            {/* Cart Sidebar */}
            <Sidebar
                visible={cartVisible}
                onHide={() => setCartVisible(false)}
                position="right"
                header="Your Order"
                footer={cartFooter}
            >
                {cartContent}
            </Sidebar>

            {/* Header */}
            <header className="bg-white border-b p-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-900">FoodExpress</h1>
                <button
                    onClick={() => setCartVisible(true)}
                    className="p-2 text-gray-700 relative hover:bg-gray-100 border-round transition-colors"
                    aria-label="Shopping cart"
                >
                    <i className="pi pi-shopping-cart text-lg"></i>
                    {cart.length > 0 && (
                        <Badge
                            value={cart.reduce((total, item) => total + item.quantity, 0)}
                            className="absolute -top-1 -right-1"
                        />
                    )}
                </button>
            </header>

            <main className="max-w-4xl mx-auto p-4">
                {/* Hero Section */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Delicious Food Delivered Fast!</h1>
                    <p className="text-gray-600">
                        Order your favorite meals and enjoy our culinary right to your doorstep.
                    </p>
                </div>

                {/* Food Items - Simple List */}
                <div className="space-y-6">
                    {foodItems.map(item => (
                        <div key={item.id} className="flex items-center gap-4 p-4 border-round border-1 surface-card">
                            <div className="text-4xl">
                                {item.image}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                                    <span className="text-lg font-bold text-blue-600">${item.price}</span>
                                </div>
                                <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 border-round">
                                        {item.category}
                                    </span>
                                    <Button
                                        label="Add to Cart"
                                        icon="pi pi-shopping-cart"
                                        onClick={() => addToCart(item)}
                                        className="p-button-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </>
    );
}

HomePage.getLayout = function HomePage(page) {
    return <>{page}</>;
};

export default HomePage;
