declare module 'react-native' {
  import * as React from 'react';

  export interface ViewProps {
    style?: any;
    children?: React.ReactNode;
  }
  export class View extends React.Component<ViewProps> {}

  export interface TextProps {
    style?: any;
    children?: React.ReactNode;
  }
  export class Text extends React.Component<TextProps> {}

  export interface TextInputProps {
    style?: any;
    value?: string;
    onChangeText?: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
    placeholderTextColor?: string;
    keyboardType?: string;
    multiline?: boolean;
  }
  export class TextInput extends React.Component<TextInputProps> {}

  export interface TouchableOpacityProps {
    style?: any;
    onPress?: () => void;
    children?: React.ReactNode;
  }
  export class TouchableOpacity extends React.Component<TouchableOpacityProps> {}

  export interface FlatListProps<T> {
    data: T[];
    renderItem: (info: { item: T; index: number }) => React.ReactElement;
    keyExtractor: (item: T) => string;
    style?: any;
    ListEmptyComponent?: React.ReactElement;
  }
  export class FlatList<T> extends React.Component<FlatListProps<T>> {}

  export interface ScrollViewProps {
    style?: any;
    children?: React.ReactNode;
  }
  export class ScrollView extends React.Component<ScrollViewProps> {}

  export class Alert {
    static alert(title: string, message?: string): void;
  }

  export class StyleSheet {
    static create<T extends { [key: string]: any }>(styles: T): T;
  }

    export interface ImageProps {
      source: any;
      style?: any;
      resizeMode?: string;
    }
    export class Image extends React.Component<ImageProps> {}
}