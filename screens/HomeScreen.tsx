/// <reference types="react" />
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Picker } from '@react-native-picker/picker';
import { MenuItem, SortKey } from '../App';

const THEME_ACCENT = '#FFD700';
const THEME_BUTTON_BG = '#F5F5F5';

interface HomeScreenProps {
  navigation: {
    navigate: (screen: string) => void;
  };
  menuItems: MenuItem[];
  sortKey: SortKey;
  setSortKey: (key: SortKey) => void;
  loggedIn: boolean;
  setLoggedIn: (val: boolean) => void;
  removeItem: (id: string) => void;
  setMenuItems: (items: MenuItem[]) => void;
  specials: Array<{ id: string; name: string; desc: string; oldPrice: number; newPrice: number; category?: string; items?: string[] }>;
  setSpecials: (specials: Array<{ id: string; name: string; desc: string; oldPrice: number; newPrice: number; category?: string; items?: string[] }>) => void;
}

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: 'Sort by Course/Category', value: 'course' },
  { label: 'Sort by Name (A-Z)', value: 'name' },
  { label: 'Sort by Name (Z-A)', value: 'nameDesc' },
  { label: 'Sort by Price (Low to High)', value: 'priceAsc' },
  { label: 'Sort by Price (High to Low)', value: 'priceDesc' },
  { label: 'Sort by Item Type (Dish/Bev)', value: 'type' },
  { label: 'Sort by Description (A-Z)', value: 'descAsc' },
  { label: 'Sort by Description (Z-A)', value: 'descDesc' },
];

const HomeScreen: React.FC<HomeScreenProps> = ({
  navigation,
  menuItems,
  sortKey,
  setSortKey,
  loggedIn,
  setLoggedIn,
  removeItem,
  setMenuItems,
  specials,
  setSpecials
}: HomeScreenProps) => {
  // Specials display at top
  const renderSpecials = () => {
    return (
      <View style={{ backgroundColor: '#333', borderRadius: 12, padding: 18, marginBottom: 24, borderWidth: 2, borderColor: THEME_ACCENT }}>
        <Text style={{ color: THEME_ACCENT, fontWeight: 'bold', fontSize: 20, marginBottom: 10, textAlign: 'center' }}>
          Today's Specials
        </Text>
        {specials.length > 0 ? specials.map((special: { id: string; name: string; desc: string; oldPrice: number; newPrice: number; category?: string; items?: string[] }) => (
          <View key={special.id} style={{ backgroundColor: '#222', borderRadius: 8, padding: 12, marginBottom: 10 }}>
            <Text style={{ color: THEME_ACCENT, fontWeight: 'bold', fontSize: 16 }}>{special.name}</Text>
            <Text style={{ color: '#D0D0D0', fontSize: 14 }}>{special.desc}</Text>
            <Text style={{ color: '#ccc', fontSize: 13 }}>
              <Text style={{ textDecorationLine: 'line-through', color: '#B22222' }}>R{special.oldPrice?.toFixed(2) ?? 'N/A'}</Text>
              {'  '}→{'  '}
              <Text style={{ color: THEME_ACCENT, fontWeight: 'bold' }}>R{special.newPrice?.toFixed(2) ?? 'N/A'}</Text>
              {'  '}<Text style={{ color: '#87CEEB', fontWeight: 'bold' }}>({special.category || 'Special'})</Text>
            </Text>
          </View>
        )) : (
          <Text style={{ color: '#888', textAlign: 'center', marginBottom: 10 }}>No specials available today.</Text>
        )}
      </View>
    );
  };
  // State for editing items
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState('');
  const [editDesc, setEditDesc] = React.useState('');
  const [editPrice, setEditPrice] = React.useState('');

  // Save edited item
  const handleSaveEdit = () => {
    if (editingId) {
      setMenuItems(menuItems.map((item: MenuItem) =>
        item.id === editingId
          ? { ...item, dishName: editName, description: editDesc, price: parseFloat(editPrice) }
          : item
      ));
      setEditingId(null);
      setEditName('');
      setEditDesc('');
      setEditPrice('');
    }
  };

  // Start editing
  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setEditName(item.dishName);
    setEditDesc(item.description);
    setEditPrice(item.price.toString());
  };

  const [typeFilter, setTypeFilter] = React.useState<'All' | 'Dish' | 'Beverage'>('All');

  const totalItems = menuItems.length;
  const averagePrice = totalItems > 0 ? menuItems.reduce((sum: number, item: MenuItem) => sum + item.price, 0) / totalItems : 0;

  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  let filteredItems = menuItems.filter((item: MenuItem) => {
    return typeFilter === 'All' || item.type === typeFilter;
  });

  // Sorting logic
  switch (sortKey) {
    case 'name':
      filteredItems = filteredItems.sort((a: MenuItem, b: MenuItem) => a.dishName.localeCompare(b.dishName));
      break;
    case 'nameDesc':
      filteredItems = filteredItems.sort((a: MenuItem, b: MenuItem) => b.dishName.localeCompare(a.dishName));
      break;
    case 'priceAsc':
      filteredItems = filteredItems.sort((a: MenuItem, b: MenuItem) => a.price - b.price);
      break;
    case 'priceDesc':
      filteredItems = filteredItems.sort((a: MenuItem, b: MenuItem) => b.price - a.price);
      break;
    case 'descAsc':
      filteredItems = filteredItems.sort((a: MenuItem, b: MenuItem) => a.description.localeCompare(b.description));
      break;
    case 'descDesc':
      filteredItems = filteredItems.sort((a: MenuItem, b: MenuItem) => b.description.localeCompare(a.description));
      break;
    // Add more sort cases as needed
    default:
      break;
  }

  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.menuItem}>
      {editingId === item.id ? (
        <>
          <View style={styles.itemHeader}>
            <TextInput
              style={[styles.dishName, { backgroundColor: '#fff', color: '#222', marginBottom: 4 }]}
              value={editName}
              onChangeText={setEditName}
              placeholder="Dish Name"
            />
            <TextInput
              style={[styles.price, { backgroundColor: '#fff', color: '#222', width: 80 }]}
              value={editPrice}
              onChangeText={setEditPrice}
              placeholder="Price"
              keyboardType="numeric"
            />
          </View>
          <TextInput
            style={[styles.description, { backgroundColor: '#fff', color: '#222', marginBottom: 4 }]}
            value={editDesc}
            onChangeText={setEditDesc}
            placeholder="Description"
          />
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
            <TouchableOpacity style={styles.removeButton} onPress={() => setEditingId(null)}>
              <Text style={styles.removeButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addButton} onPress={handleSaveEdit}>
              <Text style={styles.removeButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <View style={styles.itemHeader}>
            <Text style={styles.dishName}>{item.dishName}</Text>
            <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
          </View>
          <Text style={styles.courseTag}>{item.course} <Text style={{color: item.type === 'Dish' ? '#E9967A' : '#87CEEB'}}>({item.type})</Text></Text>
          <Text style={styles.description}>{item.description}</Text>
          {loggedIn && (
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
              <TouchableOpacity style={styles.removeButton} onPress={() => removeItem(item.id)}>
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addButton} onPress={() => startEdit(item)}>
                <Text style={styles.removeButtonText}>Edit</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {renderSpecials()}
      <TouchableOpacity style={styles.logoButton} onPress={() => navigation.navigate('Login')}>
        <Image source={require('../assets/logo.jpg')} style={styles.logoLarge} />
      </TouchableOpacity>
      {/* Removed text below logo for cleaner look */}

      {/* Statistics Display */}
      <View style={styles.statsContainer}>
        <Text style={styles.statText}>
          Total Recipes: <Text style={styles.statValue}>{totalItems}</Text>
        </Text>
        <Text style={styles.statText}>
            Average Price: <Text style={styles.statValue}>R{averagePrice.toFixed(2)}</Text> 
        </Text>
      </View>

      {/* Simple Type Filter */}
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>Show:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={typeFilter}
            onValueChange={setTypeFilter}
            dropdownIconColor={THEME_ACCENT}
            style={styles.picker}
          >
            <Picker.Item label="All" value="All" color="#000" />
            <Picker.Item label="Dish" value="Dish" color="#E9967A" />
            <Picker.Item label="Beverage" value="Beverage" color="#87CEEB" />
          </Picker>
        </View>
      </View>

      <Text style={styles.menuHeader}>Today's Specials</Text>

      {/* FlatList for efficient menu item rendering */}
      {filteredItems.length > 0 ? (
        <FlatList
          data={filteredItems}
          keyExtractor={(item: MenuItem) => item.id}
          renderItem={renderItem}
          style={styles.menuList}
        />
      ) : (
        <Text style={styles.emptyText}>No items match your filters!</Text>
      )}

      {loggedIn && (
        <CustomButton
          title="Add New Item"
          onPress={() => navigation.navigate('AddDish')}
          style={styles.addButton}
        />
      )}
      <CustomButton
        title="View Menu"
        onPress={() => navigation.navigate('Menu')}
        style={styles.viewMenuButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#1E1E1E' },
  logoButton: { alignSelf: 'center', marginTop: 10, marginBottom: 10 },
  logoLarge: { width: 140, height: 140, borderRadius: 70, resizeMode: 'contain', backgroundColor: '#fff' },
  gradientTitle: { borderRadius: 12, padding: 4, marginBottom: 8, alignSelf: 'center' },
  brandTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontFamily: 'System',
    textShadowColor: '#333',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    letterSpacing: 2,
    elevation: 4,
  },
  subTitle: { fontSize: 16, color: THEME_ACCENT, textAlign: 'center', marginBottom: 20, fontStyle: 'italic' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  manageButtonLeft: { backgroundColor: '#666', minWidth: '48%' },
  manageButtonRight: { backgroundColor: THEME_ACCENT, minWidth: '48%' },
  button: { paddingVertical: 10, borderRadius: 25 },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase' },
  statsContainer: { backgroundColor: '#333', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: THEME_ACCENT },
  statText: { fontSize: 16, color: '#D0D0D0' },
  statValue: { fontWeight: 'bold', color: THEME_ACCENT },
  sortContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  sortLabel: { color: 'white', marginRight: 10, fontSize: 16, textTransform: 'uppercase' },
  pickerContainer: { flex: 1, backgroundColor: '#333', borderRadius: 5, overflow: 'hidden' },
  picker: { color: 'white' },
  menuHeader: { fontSize: 20, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 15, paddingBottom: 5, borderBottomColor: THEME_ACCENT, borderBottomWidth: 2 },
  menuList: { flex: 1 },
  menuItem: { backgroundColor: '#282828', padding: 15, borderRadius: 8, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: THEME_ACCENT, position: 'relative' },
  removeButton: { position: 'absolute', top: 10, right: 10, backgroundColor: '#B22222', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  removeButtonText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  addButton: { backgroundColor: THEME_ACCENT, marginTop: 10, borderRadius: 8 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dishName: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  price: { fontSize: 18, fontWeight: 'bold', color: THEME_ACCENT },
  courseTag: { fontSize: 12, color: '#888', marginBottom: 5 },
  description: { fontSize: 14, color: '#D0D0D0', marginTop: 5, marginBottom: 10 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#888' },
  viewMenuButton: { backgroundColor: '#3CB371', marginTop: 10, borderRadius: 8 },
});

export default HomeScreen;