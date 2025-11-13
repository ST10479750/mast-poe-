const THEME_ACCENT = '#FFD700';
const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: '#1E1E1E', justifyContent: 'center' },
  header: { fontSize: 30, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 50, textTransform: 'uppercase' },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 16, color: 'white', marginBottom: 5 },
  input: { height: 50, backgroundColor: '#333', color: 'white', paddingHorizontal: 15, borderRadius: 8, borderBottomColor: THEME_ACCENT, borderBottomWidth: 1 },
  button: { paddingVertical: 15, borderRadius: 25 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', fontSize: 18, textTransform: 'uppercase' },
  loginButton: { backgroundColor: THEME_ACCENT, marginTop: 30 },
  subHeader: { fontSize: 20, color: THEME_ACCENT, textAlign: 'center', marginVertical: 20, fontWeight: 'bold' },
  menuList: { marginTop: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#282828', padding: 12, borderRadius: 8, marginBottom: 10 },
  menuItemName: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  menuItemDesc: { color: '#D0D0D0', fontSize: 14 },
  menuItemType: { color: '#FFD700', fontSize: 12 },
  menuItemPrice: { color: '#FFD700', fontWeight: 'bold', fontSize: 16 },
  removeButton: { backgroundColor: '#B22222', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, alignSelf: 'center', marginLeft: 10 },
  removeButtonText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 20 },
});

import React, { useState } from 'react'; //
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { MenuItem } from '../App';

const CHEF_USERNAME = 'chef';
const CHEF_PASSWORD = 'password123'; 

interface LoginScreenProps {
  navigation: any;
  menuItems: MenuItem[];
  removeItem: (id: string) => void;
  setMenuItems: (items: MenuItem[]) => void;
  specials: Array<{ id: string; name: string; desc: string; oldPrice: number; newPrice: number; category?: string; items?: string[] }>;
  setSpecials: (specials: Array<{ id: string; name: string; desc: string; oldPrice: number; newPrice: number; category?: string; items?: string[] }>) => void;
}


const LoginScreen: React.FC<LoginScreenProps> = ({ navigation, menuItems, removeItem, setMenuItems, specials, setSpecials }) => {
  // Handler to remove a special
  const handleRemoveSpecial = (id: string) => {
    setSpecials(specials.filter(s => s.id !== id));
    setSuccessMsg('Special removed.');
  };

  // Specials logic: show all menu items, allow selection, edit price, combo mode
  const [selectedSpecialIds, setSelectedSpecialIds] = useState<string[]>([]);
  const [specialPrice, setSpecialPrice] = useState('');
  const [isCombo, setIsCombo] = useState(false);
  const [secondDishId, setSecondDishId] = useState<string>('');

  // Add selected menu item as special
  const handleAddSpecial = () => {
    let ids: string[] = [];
    if (isCombo) {
      if (selectedSpecialIds.length === 1 && secondDishId && specialPrice.trim()) {
        ids = [selectedSpecialIds[0], secondDishId];
        const selectedItems = menuItems.filter(item => ids.includes(item.id));
        const comboName = selectedItems.map(item => item.dishName).join(' + ');
        const comboDesc = selectedItems.map(item => item.description).join(' | ');
        const oldTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);
        setSpecials([
          ...specials,
          {
            id: Date.now().toString(),
            name: comboName,
            desc: comboDesc,
            oldPrice: oldTotal,
            newPrice: parseFloat(specialPrice),
            category: 'Combo',
            items: ids
          }
        ]);
        setSuccessMsg('Combo special added!');
        setSelectedSpecialIds([]);
        setSecondDishId('');
        setSpecialPrice('');
      }
    } else {
      if (selectedSpecialIds.length === 1 && specialPrice.trim()) {
        const item = menuItems.find(item => item.id === selectedSpecialIds[0]);
        if (item) {
          setSpecials([
            ...specials,
            {
              id: Date.now().toString(),
              name: item.dishName,
              desc: item.description,
              oldPrice: item.price,
              newPrice: parseFloat(specialPrice),
              category: item.course,
              items: [item.id]
            }
          ]);
          setSuccessMsg('Special added!');
          setSelectedSpecialIds([]);
          setSpecialPrice('');
        }
      }
    }
  };
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleLogin = () => {
    if (username === CHEF_USERNAME && password === CHEF_PASSWORD) {
      setLoggedIn(true);
      setSuccessMsg("Login Successful! You can now manage menu items.");
    } else {
      Alert.alert("Login Failed");
    }
  };

  const handleRemoveRequest = (id: string) => {
    setRemovingId(id);
  };

  const confirmRemove = () => {
    if (removingId) {
      removeItem(removingId);
      setSuccessMsg("Item removed from menu.");
      setRemovingId(null);
    }
  };

  const cancelRemove = () => {
    setRemovingId(null);
  };

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CHEF LOGIN</Text>

      {!loggedIn ? (
        <>
          {/* Input Field: Username */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter username"
              placeholderTextColor="#888"
              value={username}
              onChangeText={setUsername}
            />
          </View>

          {/* Input Field: Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor="#888"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* Login Button */}
          <CustomButton title="LOGIN" onPress={handleLogin} style={styles.loginButton} />
        </>
      ) : (
        <ScrollView style={{ flex: 1, paddingBottom: 40 }}>
          {/* Success Message */}
          {successMsg && (
            <View style={{ backgroundColor: '#333', padding: 10, borderRadius: 8, marginBottom: 10 }}>
              <Text style={{ color: 'lightgreen', textAlign: 'center', fontWeight: 'bold' }}>{successMsg}</Text>
            </View>
          )}

          {/* Today's Specials Section - visually distinct at top */}
          <View style={{ backgroundColor: '#333', borderRadius: 12, padding: 18, marginBottom: 24, borderWidth: 2, borderColor: THEME_ACCENT }}>
          <Text style={{ color: THEME_ACCENT, fontWeight: 'bold', fontSize: 20, marginBottom: 10, textAlign: 'center' }}>
            Today's Specials
          </Text>
          <Text style={{ color: '#ccc', fontSize: 14, marginBottom: 14, textAlign: 'center' }}>
            Select any menu item below to mark as a special, set a new price, and display the old price.
          </Text>
          {/* Select menu item to mark as special */}
          <View style={{ marginBottom: 12 }}>
            <Text style={{ color: '#fff', marginBottom: 6 }}>Select item:</Text>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              {menuItems.map(item => {
                const selected = selectedSpecialIds.includes(item.id);
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={{
                      backgroundColor: selected ? THEME_ACCENT : '#222',
                      borderRadius: 8,
                      padding: 10,
                      marginRight: 8,
                      borderWidth: selected ? 2 : 0,
                      borderColor: THEME_ACCENT
                    }}
                    onPress={() => {
                      setSelectedSpecialIds(selected
                        ? selectedSpecialIds.filter(id => id !== item.id)
                        : [item.id]);
                    }}
                  >
                    <Text style={{ color: selected ? '#222' : '#fff', fontWeight: 'bold' }}>{item.dishName}</Text>
                    <Text style={{ color: '#ccc', fontSize: 12 }}>{item.type} - {item.course}</Text>
                    <Text style={{ color: '#ccc', fontSize: 12 }}>R{item.price.toFixed(2)}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {/* Combo checkbox */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Text style={{ color: '#fff', marginRight: 8 }}>Combo Special?</Text>
              <TouchableOpacity
                style={{ width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: THEME_ACCENT, backgroundColor: isCombo ? THEME_ACCENT : '#222', justifyContent: 'center', alignItems: 'center' }}
                onPress={() => setIsCombo(!isCombo)}
              >
                {isCombo && <View style={{ width: 12, height: 12, backgroundColor: '#222', borderRadius: 2 }} />}
              </TouchableOpacity>
            </View>
            {/* Second dish selector for combo */}
            {isCombo && selectedSpecialIds.length === 1 && (
              <View style={{ marginBottom: 8 }}>
                <Text style={{ color: '#fff', marginBottom: 4 }}>Select second dish for combo:</Text>
                <View style={{ flexDirection: 'row' }}>
                  {menuItems.filter(item => item.id !== selectedSpecialIds[0]).map(item => (
                    <TouchableOpacity
                      key={item.id}
                      style={{
                        backgroundColor: secondDishId === item.id ? THEME_ACCENT : '#222',
                        borderRadius: 8,
                        padding: 10,
                        marginRight: 8,
                        borderWidth: secondDishId === item.id ? 2 : 0,
                        borderColor: THEME_ACCENT
                      }}
                      onPress={() => setSecondDishId(item.id)}
                    >
                      <Text style={{ color: secondDishId === item.id ? '#222' : '#fff', fontWeight: 'bold' }}>{item.dishName}</Text>
                      <Text style={{ color: '#ccc', fontSize: 12 }}>{item.type} - {item.course}</Text>
                      <Text style={{ color: '#ccc', fontSize: 12 }}>R{item.price.toFixed(2)}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
            {(selectedSpecialIds.length === 1 && (!isCombo || (isCombo && secondDishId))) && (
              <>
                <Text style={{ color: '#fff', marginBottom: 4 }}>Set {isCombo ? 'combo' : 'special'} price:</Text>
                <TextInput
                  style={[styles.input, { marginBottom: 8 }]}
                  placeholder={isCombo ? 'Combo price (e.g. 99.99)' : 'Special price (e.g. 49.99)'}
                  placeholderTextColor="#888"
                  value={specialPrice}
                  onChangeText={setSpecialPrice}
                  keyboardType="numeric"
                />
                <CustomButton title={isCombo ? 'Add Combo Special' : 'Add Special'} onPress={handleAddSpecial} style={styles.loginButton} />
              </>
            )}
          </View>
          {/* List of Specials with old/new price */}
          <FlatList
            data={specials}
            keyExtractor={(item: any) => item.id}
            renderItem={({ item }: { item: any }) => (
              <View style={{ backgroundColor: '#222', borderRadius: 8, padding: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: THEME_ACCENT, fontWeight: 'bold', fontSize: 16 }}>{item.name}</Text>
                  <Text style={{ color: '#D0D0D0', fontSize: 14 }}>{item.desc}</Text>
                  <Text style={{ color: '#ccc', fontSize: 13 }}>
                    <Text style={{ textDecorationLine: 'line-through', color: '#B22222' }}>R{item.oldPrice?.toFixed(2) ?? 'N/A'}</Text>
                    {'  '}→{'  '}
                    <Text style={{ color: THEME_ACCENT, fontWeight: 'bold' }}>R{item.newPrice?.toFixed(2) ?? 'N/A'}</Text>
                  </Text>
                </View>
                <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveSpecial(item.id)}>
                  <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>No specials added yet.</Text>}
            style={{ marginTop: 10 }}
          />
          </View>

          {/* Regular Menu Management Section - below specials */}
          <View style={{ backgroundColor: '#222', borderRadius: 10, padding: 16, flex: 1 }}>
            <Text style={{ color: THEME_ACCENT, fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>
              Menu Inventory
            </Text>
            <Text style={{ color: '#ccc', fontSize: 13, marginBottom: 12 }}>
              Tap "Remove" next to any item to delete it from the menu. This action cannot be undone.
            </Text>
            <FlatList
              data={menuItems}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <View style={styles.menuItem}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuItemName}>{item.dishName}</Text>
                    <Text style={styles.menuItemDesc}>{item.description}</Text>
                    <Text style={styles.menuItemType}>{item.type} - {item.course}</Text>
                    <Text style={styles.menuItemPrice}>R{item.price.toFixed(2)}</Text>
                  </View>
                  <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveRequest(item.id)}>
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              )}
              ListEmptyComponent={<Text style={styles.emptyText}>No items in menu.</Text>}
              style={styles.menuList}
            />
          </View>

          {/* Floating Add Item Button */}
          <TouchableOpacity
            style={{
              marginTop: 20,
              alignSelf: 'flex-end',
              backgroundColor: THEME_ACCENT,
              borderRadius: 30,
              paddingVertical: 16,
              paddingHorizontal: 28,
              elevation: 5,
              shadowColor: '#000',
              shadowOpacity: 0.2,
              shadowRadius: 8,
              shadowOffset: { width: 0, height: 2 },
            }}
            onPress={() => navigation.navigate('AddDish')}
          >
            <Text style={{ color: '#222', fontWeight: 'bold', fontSize: 18 }}>+ Add Item</Text>
          </TouchableOpacity>

          {/* Remove Confirmation Dialog */}
          {removingId && (
            <View style={{
              position: 'relative',
              backgroundColor: '#222',
              padding: 24,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              elevation: 10,
              marginTop: 20
            }}>
              <Text style={{ color: THEME_ACCENT, fontWeight: 'bold', fontSize: 16, marginBottom: 10, textAlign: 'center' }}>
                Confirm Removal
              </Text>
              <Text style={{ color: '#ccc', fontSize: 14, marginBottom: 18, textAlign: 'center' }}>
                Are you sure you want to remove this item from the menu? This cannot be undone.
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                <TouchableOpacity onPress={confirmRemove} style={{ backgroundColor: '#B22222', padding: 12, borderRadius: 8, minWidth: 100 }}>
                  <Text style={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>Remove</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={cancelRemove} style={{ backgroundColor: THEME_ACCENT, padding: 12, borderRadius: 8, minWidth: 100 }}>
                  <Text style={{ color: '#222', fontWeight: 'bold', textAlign: 'center' }}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
  }

  export default LoginScreen;
