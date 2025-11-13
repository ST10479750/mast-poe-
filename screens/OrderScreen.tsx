// screens/OrderScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { MenuItem } from '../App';

const THEME_ACCENT = '#FFD700';
const THEME_BUTTON_BG = '#F5F5F5';

interface OrderScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
  order: MenuItem[];
  setOrder: (items: MenuItem[]) => void;
}

const OrderScreen: React.FC<OrderScreenProps> = ({ navigation, order, setOrder }) => {
  const orderNumber = 'CK' + Math.floor(Math.random() * 9000 + 1000); // Unique tracking number
  const subtotal = order.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.15; // Example 15% VAT
  const total = subtotal + tax;
  
  const handlePlaceOrder = () => {
      // Fun alert for order confirmation
      Alert.alert("Order Placed!", `Your order #${orderNumber} is being prepared! The kitchen thanks you.`);
      setOrder([]);
  }

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  const handleRemoveItem = (id: string) => {
    setOrder(order.filter(item => item.id !== id));
  };

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.orderItem}>
      <View style={{ flex: 1 }}>
        <Text style={styles.orderItemName}>{item.dishName} ({item.course})</Text>
        <Text style={styles.orderItemPrice}>R{item.price.toFixed(2)}</Text>
      </View>
      <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveItem(item.id)}>
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

    return (
      <View style={styles.container}>
        <Text style={styles.header}>Your Final Order</Text>
        <Text style={styles.orderNum}>Tracking Number: <Text style={styles.orderNumValue}>{orderNumber}</Text></Text>

        <FlatList
          data={order}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          style={styles.orderList}
          ListEmptyComponent={<Text style={styles.emptyText}>Your cart is empty!</Text>}
        />

        {/* Totals Section */}
        <View style={styles.totalsContainer}>
            <View style={styles.totalRow}><Text style={styles.totalLabel}>Subtotal</Text><Text style={styles.totalValue}>R{subtotal.toFixed(2)}</Text></View>
            <View style={styles.totalRow}><Text style={styles.totalLabel}>Tax/VAT (15%)</Text><Text style={styles.totalValue}>R{tax.toFixed(2)}</Text></View>
            <View style={[styles.totalRow, styles.grandTotalRow]}><Text style={styles.totalLabel}>Grand Total</Text><Text style={[styles.totalValue, styles.grandTotalValue]}>R{total.toFixed(2)}</Text></View>
        </View>

        {/* Action Buttons */}
        <View>
          <CustomButton 
            title="PLACE ORDER" 
            onPress={handlePlaceOrder} 
            style={styles.placeOrderButton}
          />
          <CustomButton 
            title="Back to Home" 
            onPress={() => navigation.navigate('Home')} 
            style={styles.backButton}
          />
        </View>
      </View>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#1E1E1E' },
  header: { fontSize: 28, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 10, textTransform: 'uppercase' },
  orderNum: { color: 'white', textAlign: 'center', marginBottom: 20 },
  orderNumValue: { fontWeight: 'bold', color: 'lightgreen' },
  orderList: { flex: 1, borderTopWidth: 1, borderTopColor: '#333', paddingTop: 10 },
  orderItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#282828' },
  orderItemName: { color: 'white', fontSize: 16 },
  orderItemPrice: { color: THEME_ACCENT, fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 20 },
  totalsContainer: { padding: 15, backgroundColor: '#282828', borderRadius: 8, marginTop: 10 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  removeButton: { backgroundColor: '#B22222', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, alignSelf: 'center', marginLeft: 10 },
  removeButtonText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  totalLabel: { color: '#D0D0D0', fontSize: 16 },
  totalValue: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  grandTotalRow: { borderTopWidth: 2, borderTopColor: THEME_ACCENT, marginTop: 5, paddingTop: 10 },
  grandTotalValue: { fontSize: 20, color: 'lightgreen' },
  button: { paddingVertical: 12, borderRadius: 8, marginTop: 10 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase', fontSize: 18 },
  placeOrderButton: { backgroundColor: THEME_ACCENT },
  backButton: { backgroundColor: '#666' }
});

export default OrderScreen;