import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  Linking,
  Platform,
  KeyboardAvoidingView 
} from 'react-native';

export default function App() {
  // المحول السريع
  const [oldValue, setOldValue] = useState('');
  const [newValue, setNewValue] = useState('');

  // الحساب المختلط
  const [mixOld, setMixOld] = useState('');
  const [mixNew, setMixNew] = useState('');
  const [mixResult, setMixResult] = useState(null);

  // دالة لتنسيق الأرقام لتظهر بالإنجليزية دائماً مع فواصل آلاف
  const formatEnglishNumber = (num) => {
    if (num === null || num === undefined) return '';
    // تحويل الرقم لنص واستخدام Regex لإضافة فواصل آلاف مع ضمان الأرقام الإنجليزية
    return num.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,').replace('.00', '');
  };

  const clearFastConverter = () => {
    setOldValue('');
    setNewValue('');
  };

  const clearMixConverter = () => {
    setMixOld('');
    setMixNew('');
    setMixResult(null);
  };

  const convertToNew = (val) => {
    const sanitizedVal = val.replace(/,/g, '.'); 
    setOldValue(sanitizedVal);
    if (sanitizedVal && !isNaN(sanitizedVal)) {
      setNewValue((parseFloat(sanitizedVal) / 100).toString());
    } else {
      setNewValue('');
    }
  };

  const convertToOld = (val) => {
    const sanitizedVal = val.replace(/,/g, '.');
    setNewValue(sanitizedVal);
    if (sanitizedVal && !isNaN(sanitizedVal)) {
      setOldValue((parseFloat(sanitizedVal) * 100).toString());
    } else {
      setOldValue('');
    }
  };

  const calculateMix = () => {
    const oldPart = parseFloat(mixOld) || 0;
    const newPart = parseFloat(mixNew) || 0;
    const totalInNew = (oldPart / 100) + newPart;
    setMixResult(totalInNew);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          
          <View style={styles.headerContainer}>
             <Text style={styles.header}>محول العملة السورية</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
               <TouchableOpacity onPress={clearFastConverter} style={styles.clearButton}>
                  <Text style={styles.clearButtonText}>مسح ⟲</Text>
               </TouchableOpacity>
               <Text style={styles.cardTitle}>المحول السريع</Text>
            </View>
            
            <Text style={styles.label}>العملة القديمة (ل.س)</Text>
            <TextInput 
              style={styles.input} 
              keyboardType="numeric" 
              placeholder="0"
              value={oldValue}
              onChangeText={convertToNew}
            />

            <View style={styles.divider}>
              <Text style={styles.arrowText}>⇅</Text>
            </View>

            <Text style={styles.label}>العملة الجديدة (ل.س)</Text>
            <TextInput 
              style={[styles.input, styles.inputHighlight]} 
              keyboardType="numeric" 
              placeholder="0"
              value={newValue}
              onChangeText={convertToOld}
            />
          </View>

          <View style={[styles.card, styles.cardRed]}>
            <View style={styles.cardHeaderRow}>
               <TouchableOpacity onPress={clearMixConverter} style={styles.clearButton}>
                  <Text style={styles.clearButtonText}>مسح ⟲</Text>
               </TouchableOpacity>
               <Text style={styles.cardTitle}>حساب مبالغ مختلطة</Text>
            </View>
            
            <TextInput 
              style={styles.input} 
              placeholder="المبلغ بالعملة القديمة" 
              keyboardType="numeric"
              value={mixOld}
              onChangeText={setMixOld}
            />
            <TextInput 
              style={[styles.input, {marginTop: 10}]} 
              placeholder="المبلغ بالعملة الجديدة" 
              keyboardType="numeric"
              value={mixNew}
              onChangeText={setMixNew}
            />
            
            <TouchableOpacity style={styles.button} onPress={calculateMix}>
              <Text style={styles.buttonText}>احسب الإجمالي</Text>
            </TouchableOpacity>

            {mixResult !== null && (
              <View style={styles.resultBox}>
                <Text style={styles.resultText}>
                  الإجمالي بالجديد: {formatEnglishNumber(mixResult)}
                </Text>
                <Text style={styles.resultText}>
                  الإجمالي بالقديم: {formatEnglishNumber(mixResult * 100)}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>by: HiShaM SM</Text>
            <TouchableOpacity onPress={() => Linking.openURL('https://t.me/Hisham_SM')}>
              <Text style={styles.telegramText}>Telegram: @Hisham_SM</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: Platform.OS === 'android' ? 40 : 0 },
  scroll: { padding: 20 },
  headerContainer: { marginBottom: 20 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#1b5e20' },
  card: { 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 15, 
    marginBottom: 20,
    borderTopWidth: 5,
    borderTopColor: '#388e3c',
    elevation: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15
  },
  cardRed: { borderTopColor: '#d32f2f' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  clearButton: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#eee'
  },
  clearButtonText: { color: '#d32f2f', fontSize: 13, fontWeight: '600' },
  label: { fontSize: 13, color: '#666', textAlign: 'right', marginBottom: 5 },
  input: { 
    borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, padding: 12, 
    textAlign: 'right', fontSize: 20, backgroundColor: '#fff', color: '#000'
  },
  inputHighlight: { borderColor: '#388e3c', borderWidth: 1.5 },
  divider: { alignItems: 'center', marginVertical: 8 },
  arrowText: { color: '#1b5e20', fontSize: 22, fontWeight: 'bold' },
  button: { 
    backgroundColor: '#1b5e20', padding: 15, borderRadius: 10, marginTop: 15, alignItems: 'center' 
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  resultBox: { 
    marginTop: 15, padding: 12, backgroundColor: '#e8f5e9', borderRadius: 10,
    borderRightWidth: 5, borderRightColor: '#d32f2f'
  },
  resultText: { textAlign: 'right', fontWeight: 'bold', color: '#1b5e20', fontSize: 18, marginBottom: 5 },
  footerContainer: { marginTop: 20, alignItems: 'center', paddingBottom: 40 },
  footerText: { fontSize: 16, fontWeight: 'bold', color: '#444' },
  telegramText: { fontSize: 14, color: '#0088cc', marginTop: 5 }
});