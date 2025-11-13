// screens/AddDishScreen.tsx

import React, { useState, useMemo } from 'react'; 
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // External Library for selecting options
import { MenuItem } from '../App';

// Define course/type options
const ITEM_TYPES = ['Dish', 'Beverage'] as const;
const DISH_COURSES = ['Starter', 'Main', 'Dessert'] as const;
const BEVERAGE_COURSES = ['Soft Drink', 'Alcoholic', 'Hot Beverage'] as const;
const THEME_ACCENT = '#FFD700'; // Gold/Yellow accent color
const THEME_BUTTON_BG = '#F5F5F5'; // Light button background

interface AddDishScreenProps {
  navigation: {
    navigate: (screen: string) => void;
    goBack?: () => void;
  };
  addItem: (newItem: Omit<MenuItem, 'id'>) => void;
}

const AddDishScreen: React.FC<AddDishScreenProps> = ({ navigation, addItem }) => {
  // State for all required input fields
  const [itemType, setItemType] = useState<'Dish' | 'Beverage'>('Dish');
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<MenuItem['course']>(DISH_COURSES[0]); 
  const [price, setPrice] = useState('');

  // Conditional logic for course options
  const availableCourses = useMemo(() => {
    return itemType === 'Dish' ? DISH_COURSES : BEVERAGE_COURSES;
  }, [itemType]);

  const handleTypeChange = (newType: 'Dish' | 'Beverage') => {
    setItemType(newType);
    setCourse(newType === 'Dish' ? DISH_COURSES[0] : BEVERAGE_COURSES[0]);
  };

  const handleAdd = () => {
    // Input Validation
    if (!dishName || !description || !price || isNaN(parseFloat(price))) {
      Alert.alert("Ingredient Error!", "Chef, please fill in all details! We can't serve an incomplete recipe.");
      // Early exit if validation fails
      return;
    }

    const newItem: Omit<MenuItem, 'id'> = {
      dishName,
      description,
      type: itemType,
      course: course,
      price: parseFloat(price),
    };

    addItem(newItem);
    // Fun and thematic success alert!
    Alert.alert("Order Up!", `${dishName} has been successfully added to the menu array! It's ready for service.`);
    navigation.goBack?.(); 
  };
  
  const CustomButton = ({ title, onPress, style }: { title: string, onPress: () => void, style?: any }) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>The Recipe Book</Text>
      
      {/* Item Type Selection */}
      <View style={styles.inputGroup}>
          <Text style={styles.label}>Select Item Type</Text>
          <View style={styles.pickerContainer}>
              <Picker
                  selectedValue={itemType}
                  onValueChange={(itemValue: 'Dish' | 'Beverage') => handleTypeChange(itemValue)}
                  dropdownIconColor={THEME_ACCENT}
                  style={styles.picker}
              >
                  {ITEM_TYPES.map(t => (
                      <Picker.Item key={t} label={t} value={t} color="#000" />
                  ))}
              </Picker>
          </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Name of the {itemType}</Text>
        <TextInput
          style={styles.input}
          placeholder={`Enter Name`}
          placeholderTextColor="#888"
          value={dishName}
          onChangeText={setDishName}
        />
      </View>
      
      {/* Course Selection */}
      <View style={styles.inputGroup}>
          <Text style={styles.label}>Category ({itemType})</Text>
          <View style={styles.pickerContainer}>
              <Picker
                  selectedValue={course}
                  onValueChange={(itemValue: string) => setCourse(itemValue as MenuItem['course'])}
                  dropdownIconColor={THEME_ACCENT}
                  style={styles.picker}
              >
                  {availableCourses.map((c: string) => (
                      <Picker.Item key={c} label={c} value={c} color="#000" />
                  ))}
              </Picker>
          </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Price (R)</Text>
        <TextInput
          style={styles.input}
          placeholder="50.00"
          placeholderTextColor="#888"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />
      </View>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Description/Flavour Notes</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="What makes this special?"
          placeholderTextColor="#888"
          value={description}
          onChangeText={setDescription}
          multiline
        />
      </View>


      {/* Action Buttons */}
      <View style={styles.buttonRow}>
        <CustomButton title="CHOP! Add to Menu" onPress={handleAdd} style={styles.addButton} />
      </View>

      <CustomButton title="Back to Chef's Desk" onPress={() => navigation.navigate('Home')} style={styles.backButton} />
      
    </View>
  );
};

const styles = StyleSheet.create({
  // Styling implementation to match provided screens
  container: { flex: 1, padding: 20, backgroundColor: '#1E1E1E' },
  header: { fontSize: 30, fontWeight: 'bold', color: THEME_ACCENT, textAlign: 'center', marginBottom: 30, textTransform: 'uppercase' },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 16, color: 'white', marginBottom: 5, textTransform: 'uppercase' },
  input: { height: 40, backgroundColor: '#333', color: 'white', paddingHorizontal: 10, borderRadius: 5, borderBottomColor: THEME_ACCENT, borderBottomWidth: 1 },
  textArea: { height: 80, paddingTop: 10 },
  pickerContainer: { backgroundColor: '#333', borderRadius: 5, overflow: 'hidden', borderBottomColor: THEME_ACCENT, borderBottomWidth: 1 },
  picker: { color: 'white' },
  buttonRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 20 },
  button: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 25, minWidth: '45%' },
  addButton: { backgroundColor: THEME_BUTTON_BG },
  buttonText: { color: 'black', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase' },
  backButton: { backgroundColor: '#666', marginTop: 20, minWidth: '100%' },
});

export default AddDishScreen;