import React, { useRef, useCallback } from 'react';
import { SafeAreaView, View, StyleSheet, TouchableOpacity, Text, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import MoneyInjector from './MoneyInjector';
import { MONEY_STEP } from './utils';

export default function App() {
  const webviewRef = useRef(null);

  // Send JS to the WebView to increase money
  const increaseMoney = useCallback(() => {
    if (webviewRef.current) {
      webviewRef.current.injectJavaScript(window.increaseMoney(${MONEY_STEP});true;);
    }
  }, []);

  // Send JS to the WebView to decrease money
  const decreaseMoney = useCallback(() => {
    if (webviewRef.current) {
      webviewRef.current.injectJavaScript(window.decreaseMoney(${MONEY_STEP});true;);
    }
  }, []);

  // Error handling – show an alert if WebView fails to load
  const onError = ({ nativeEvent }) => {
    Alert.alert('Error', 'Could not load the page. Check your internet connection.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        ref={webviewRef}
        source={{ uri: 'https://lagoslife.app' }}
        injectedJavaScript={MoneyInjector}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        onError={onError}
        style={styles.webview}
      />

      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.button} onPress={decreaseMoney}>
          <Text style={styles.buttonText}>- ₦1,000</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={increaseMoney}>
          <Text style={styles.buttonText}>+ ₦1,000</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  webview: { flex: 1 },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderColor: '#ddd'
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#4caf50',
    borderRadius: 6
  },
  buttonText: { color: '#fff', fontSize: 16 }
});
