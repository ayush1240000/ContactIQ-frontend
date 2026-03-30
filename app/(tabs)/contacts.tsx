import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { createContact } from '@/services/api';
import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function ContactFormScreen() {
  const colorScheme = useColorScheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [designation, setDesignation] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Validation Error', 'Name and Email are required fields');
      return;
    }

    setLoading(true);

    const payload = {
      personName: name,
      designation: designation,
      personMobile: phone,
      personEmail: email,
      personPhoto: '',
      entryType: 'MANUAL' as const,
      businessCardImage: '',
      additionalComments: notes,
    };

    const result = await createContact(payload);

    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Contact created successfully!');
      setName('');
      setEmail('');
      setPhone('');
      setDesignation('');
      setNotes('');
    } else {
      Alert.alert('Error', result.error || 'Failed to create contact');
    }
  };

  const inputStyle = {
    backgroundColor: colorScheme === 'dark' ? '#2C2C2E' : '#F2F2F7',
    color: colorScheme === 'dark' ? '#FFFFFF' : '#000000',
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <IconSymbol size={60} name="person.crop.circle.badge.plus" color={Colors[colorScheme ?? 'light'].tint} />
        <ThemedText type="title" style={styles.title}>Add New Contact</ThemedText>
        <ThemedText style={styles.subtitle}>Fill in the details below</ThemedText>
      </ThemedView>

      <ThemedView style={styles.formContainer}>
        <ThemedView style={styles.inputGroup}>
          <ThemedText type="defaultSemiBold" style={styles.label}>Name *</ThemedText>
          <TextInput
            style={[styles.input, inputStyle]}
            placeholder="Enter full name"
            placeholderTextColor={colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'}
            value={name}
            onChangeText={setName}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText type="defaultSemiBold" style={styles.label}>Email *</ThemedText>
          <TextInput
            style={[styles.input, inputStyle]}
            placeholder="email@example.com"
            placeholderTextColor={colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText type="defaultSemiBold" style={styles.label}>Phone</ThemedText>
          <TextInput
            style={[styles.input, inputStyle]}
            placeholder="+1 (555) 123-4567"
            placeholderTextColor={colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText type="defaultSemiBold" style={styles.label}>Designation</ThemedText>
          <TextInput
            style={[styles.input, inputStyle]}
            placeholder="Job title or designation"
            placeholderTextColor={colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'}
            value={designation}
            onChangeText={setDesignation}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText type="defaultSemiBold" style={styles.label}>Notes</ThemedText>
          <TextInput
            style={[styles.input, styles.textArea, inputStyle]}
            placeholder="Add any additional notes..."
            placeholderTextColor={colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
          />
        </ThemedView>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: Colors[colorScheme ?? 'light'].tint, opacity: loading ? 0.7 : 1 }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <IconSymbol size={20} name="checkmark.circle.fill" color="#FFFFFF" />
              <ThemedText style={styles.buttonText}>Save Contact</ThemedText>
            </>
          )}
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    marginTop: 16,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
  },
  input: {
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
