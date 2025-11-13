declare module '@react-navigation/native' {
  import * as React from 'react';

  export interface NavigationContainerProps {
    children: React.ReactNode;
  }
  export const NavigationContainer: React.FC<NavigationContainerProps>;
}

declare module '@react-navigation/native-stack' {
  import * as React from 'react';

  export interface StackNavigatorProps {
    initialRouteName?: string;
    screenOptions?: any;
    children: React.ReactNode;
  }
  export function createNativeStackNavigator(): {
    Navigator: React.ComponentType<StackNavigatorProps>;
    Screen: React.ComponentType<any>;
  };
}

declare module '@react-native-picker/picker' {
  import * as React from 'react';

  export interface PickerProps {
    selectedValue?: any;
    onValueChange?: (itemValue: any, itemIndex: number) => void;
    style?: any;
    children?: React.ReactNode;
    dropdownIconColor?: string;
  }

  export interface PickerItemProps {
    label: string;
    value: any;
    color?: string;
    key?: string | number;
  }

  export const Picker: React.FC<PickerProps> & {
    Item: React.FC<PickerItemProps>;
  };
}