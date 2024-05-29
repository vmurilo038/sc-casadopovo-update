import * as React from 'react';
import { WebView } from 'react-native-webview';
import CloseSubheader from '../components/CloseSubheader';
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants';
import { colors } from '../config/Constants';
import { TouchableOpacity, View } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

export default function WebViewScreen(props) {
  const { route } = props; // Destructure 'route' from 'props'
  const uri = route && route.params ? route.params : 'default_uri';

  return (
    <>
      <View
        style={{
          width: '100%',
          flexDirection: 'collumn',
          justifyContent: 'flex-start',
          backgroundColor: colors.primary,
          paddingTop: Constants.statusBarHeight,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            props.navigation.goBack();
          }}
          style={{
            alignSelf: 'flex-start',
            paddingTop: 15,
            paddingBottom: 8,
            paddingLeft: 16
          }}
        >
          <AntDesign name="close" size={25} color={'white'} />
        </TouchableOpacity>
        <View style={{width: '100%', height: 1, backgroundColor: 'rgba(0, 0, 0, 0.1)'}} />
      </View>
      <WebView style={{ flex: 1 }} source={{ uri }} />
    </>
  );
}
