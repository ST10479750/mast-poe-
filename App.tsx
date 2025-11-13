  // Order state for customer
  const [order, setOrder] = useState<MenuItem[]>([]);
// App.tsx

import React, { useState, useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native'; // Core navigation component
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // Stack navigator for screen transitions
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Import all screens
import HomeScreen from './screens/HomeScreen';
import AddDishScreen from './screens/AddDishScreen';
import LoginScreen from './screens/LoginScreen'; // Screen 4
import MenuScreen from './screens/MenuScreen'; // Screen 3
import OrderScreen from './screens/OrderScreen'; // Screen 6

const THEME_ACCENT = '#FFD700'; // Gold/Yellow accent color (used in header)

// --- DATA STRUCTURE (Attribution: IIE varsity module Mast5112) ---
// Defines the structure for a single menu item
export interface MenuItem {
  id: string; // Unique identifier
  dishName: string;
  description: string;
  type: 'Dish' | 'Beverage'; // Categorization for Chef input
  course: 'Starter' | 'Main' | 'Dessert' | 'Soft Drink' | 'Alcoholic' | 'Hot Beverage'; // Expanded course list
  price: number;
}

// Define possible sorting keys (New Feature)
export type SortKey = 'name' | 'nameDesc' | 'priceAsc' | 'priceDesc' | 'course' | 'type' | 'descAsc' | 'descDesc';

// Data Type for Navigation Parameters (Ensures type safety in navigation)
export type RootStackParamList = {
  Home: undefined;
  Menu: undefined;
  Specials: undefined; // Screen 2
  Order: undefined; // Screen 6
  AddDish: undefined; // Screen 5
  Login: undefined; // Screen 4
};

const Stack = createNativeStackNavigator();

// Navigation prop type
type NavigationProp = {
  navigation: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
};

const App = () => {
  // Application State: Holds the menu items
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: '1', dishName: 'Tomato Soup', description: 'Classic starter with fresh tomatoes and herbs.', type: 'Dish', course: 'Starter', price: 45.00 },
    { id: '2', dishName: 'Grilled Chicken', description: 'Juicy grilled chicken breast served with veggies.', type: 'Dish', course: 'Main', price: 120.00 },
    { id: '3', dishName: 'Chocolate Cake', description: 'Rich chocolate cake with ganache.', type: 'Dish', course: 'Dessert', price: 55.00 },
    { id: '4', dishName: 'Cappuccino', description: 'Hot beverage with steamed milk foam.', type: 'Beverage', course: 'Hot Beverage', price: 30.00 },
    { id: '5', dishName: 'Orange Juice', description: 'Freshly squeezed orange juice.', type: 'Beverage', course: 'Soft Drink', price: 25.00 },
    { id: '6', dishName: 'Red Wine', description: 'Premium South African red wine.', type: 'Beverage', course: 'Alcoholic', price: 80.00 },
    { id: '7', dishName: 'Greek Salad', description: 'Fresh salad with feta, olives, and tomatoes.', type: 'Dish', course: 'Starter', price: 50.00 },
    { id: '8', dishName: 'Beef Lasagna', description: 'Layered pasta with beef and cheese.', type: 'Dish', course: 'Main', price: 130.00 },
    { id: '9', dishName: 'Lemon Tart', description: 'Tangy lemon tart with a buttery crust.', type: 'Dish', course: 'Dessert', price: 60.00 },
    { id: '10', dishName: 'Espresso', description: 'Strong Italian coffee shot.', type: 'Beverage', course: 'Hot Beverage', price: 28.00 },
    { id: '11', dishName: 'Apple Juice', description: 'Chilled apple juice.', type: 'Beverage', course: 'Soft Drink', price: 22.00 },
    { id: '12', dishName: 'White Wine', description: 'Crisp South African white wine.', type: 'Beverage', course: 'Alcoholic', price: 85.00 },
    { id: '13', dishName: 'Garlic Bread', description: 'Toasted bread with garlic butter.', type: 'Dish', course: 'Starter', price: 35.00 },
    { id: '14', dishName: 'Vegetable Curry', description: 'Spicy mixed vegetable curry.', type: 'Dish', course: 'Main', price: 110.00 },
  ]);
  // Specials state for today's specials
  const [specials, setSpecials] = useState<Array<{ id: string; name: string; desc: string; oldPrice: number; newPrice: number; category?: string; items?: string[] }>>([]);
  const [sortKey, setSortKey] = useState<SortKey>('course');
  const [loggedIn, setLoggedIn] = useState(false);

  // Remove item by id
  const removeItem = (id: string) => {
    setMenuItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Function to add a new item to the array state
  const addItem = (newItem: Omit<MenuItem, 'id'>) => {
    const newItemWithId: MenuItem = { ...newItem, id: Date.now().toString() };
    setMenuItems(prevItems => [...prevItems, newItemWithId]); 
  };

  // --- SORTING LOGIC (New Feature) ---
  const sortedItems = useMemo(() => {
    const sorted = [...menuItems]; 
    sorted.sort((a, b) => { //
      if (sortKey === 'name') return a.dishName.localeCompare(b.dishName);
      if (sortKey === 'priceAsc') return a.price - b.price;
      if (sortKey === 'priceDesc') return b.price - a.price;
      if (sortKey === 'course') return a.course.localeCompare(b.course);
      if (sortKey === 'type') return a.type.localeCompare(b.type);
      return 0;
    });
    return sorted;
  }, [menuItems, sortKey]);

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: styles.header, // Apply styling based on design
          headerTintColor: 'white',
          headerTitleStyle: styles.headerTitle
        }}
      >
        {/* Screen 1: Home/Chef Dashboard */}
        <Stack.Screen name="Home" options={{ title: "Christoffel's Kitchen" }}>
          {(props: NavigationProp) => 
            <HomeScreen 
              {...props} 
              menuItems={sortedItems}
              sortKey={sortKey}
              setSortKey={setSortKey}
              loggedIn={loggedIn}
              setLoggedIn={setLoggedIn}
              removeItem={removeItem}
              setMenuItems={setMenuItems}
              specials={specials}
              setSpecials={setSpecials}
            />}
        </Stack.Screen>

        {/* Screen 3: Customer Menu View */}
        <Stack.Screen name="Menu" options={{ title: "Our Full Menu" }}>
          {(props: NavigationProp) => <MenuScreen {...props} menuItems={sortedItems} order={order} setOrder={setOrder} />}
        </Stack.Screen>

        {/* Screen 2: Specials View */}

        {/* Screen 6: Order Screen */}
        <Stack.Screen name="Order" options={{ title: "Final Order" }}>
          {(props: NavigationProp) => <OrderScreen {...props} order={order} setOrder={setOrder} />}
        </Stack.Screen>

        {/* Screen 5: Add Dish/Beverage */}
        <Stack.Screen name="AddDish" options={{ title: "Add Dish/Beverage" }}>
          {(props: NavigationProp) => <AddDishScreen {...props} addItem={addItem} />}
        </Stack.Screen>


        {/* AddSpecialScreen for adding specials */}

        {/* Screen 4: Login */}
        <Stack.Screen name="Login" options={{ title: "Chef Login" }}>
          {(props: NavigationProp) => <LoginScreen {...props} menuItems={menuItems} removeItem={removeItem} setMenuItems={setMenuItems} specials={specials} setSpecials={setSpecials} />}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1E1E1E',
  },
  headerTitle: {
    fontWeight: 'bold',
    color: THEME_ACCENT // Themed accent color
  }
});

export default App;