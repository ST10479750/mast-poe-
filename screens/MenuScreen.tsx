// screens/MenuScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MenuItem } from '../App';

const THEME_ACCENT = '#FFD700';
const THEME_BUTTON_BG = '#F5F5F5';

interface MenuScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
  menuItems: MenuItem[];
  order: MenuItem[];
  setOrder: (items: MenuItem[]) => void;
}

const MenuScreen: React.FC<MenuScreenProps> = ({ navigation, menuItems, order, setOrder }) => {

  // Define the desired order of courses
  const courseOrder = ['Starter', 'Main', 'Dessert', 'Beverage'];

  // Group items by course
  const groupedByCourse: Record<string, MenuItem[]> = {};
  courseOrder.forEach(course => {
    groupedByCourse[course] = [];
  });
  menuItems.forEach(item => {
    if (groupedByCourse[item.course]) {
      groupedByCourse[item.course].push(item);
    }
  });

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.brandTitle}>The Full Spread</Text>

      <ScrollView style={styles.menuScroll}>
        {courseOrder.map(course => (
          groupedByCourse[course].length > 0 && (
            <View key={course} style={styles.groupContainer}>
              <Text style={styles.groupHeader}>{course.toUpperCase()}</Text>
              {groupedByCourse[course].map(item => (
                <View key={item.id} style={styles.menuItem}>
                  <View style={styles.itemHeader}>
                    <Text style={styles.dishName}>{item.dishName}</Text>
                    <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
                  </View>
                  <Text style={styles.description}>{item.description}</Text>
                  <CustomButton 
                      title="Add to Order" 
                      onPress={() => setOrder([...order, item])}
                      style={styles.addToOrderButton}
                  />
                </View>
              ))}
            </View>
          )
        ))}
      </ScrollView>

      {/* Floating Cart Icon */}
      <TouchableOpacity
        style={styles.cartFloating}
        onPress={() => navigation.navigate('Order')}
      >
        <View style={styles.cartCircle}>
          <Text style={styles.cartIcon}>🛒</Text>
          {order.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{order.length}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <CustomButton 
        title="Back to Home" 
        onPress={() => navigation.navigate('Home')} 
        style={styles.backButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#1E1E1E' },
  brandTitle: { fontSize: 24, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 20, marginTop: 10, textTransform: 'uppercase' },
  menuScroll: { flex: 1 },
  groupContainer: { marginBottom: 20 },
  groupHeader: { fontSize: 20, fontWeight: 'bold', color: 'lightgray', borderBottomWidth: 1, borderBottomColor: THEME_ACCENT, paddingBottom: 5, marginBottom: 10 },
  menuItem: { backgroundColor: '#282828', padding: 15, borderRadius: 8, marginBottom: 10 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dishName: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  price: { fontSize: 18, fontWeight: 'bold', color: THEME_ACCENT },
  description: { fontSize: 14, color: '#D0D0D0', marginTop: 5 },
  button: { paddingVertical: 8, borderRadius: 5, marginTop: 10 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase' },
  addToOrderButton: { backgroundColor: THEME_BUTTON_BG },
  viewOrderButton: { backgroundColor: '#3CB371', marginTop: 10 },
  backButton: { backgroundColor: '#666' },
  cartFloating: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    zIndex: 10,
    elevation: 10,
  },
  cartCircle: {
    backgroundColor: THEME_ACCENT,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  cartIcon: {
    fontSize: 32,
    color: '#222',
    fontWeight: 'bold',
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#B22222',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default MenuScreen;