import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getContacts } from '@/services/api';
import { useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

interface Contact {
  id: string;
  personName: string;
  personEmail: string;
  personMobile?: string;
  designation?: string;
  additionalComments?: string;
}

export default function ContactListScreen() {
  const colorScheme = useColorScheme();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchContacts = async (isRefreshing = false) => {
    if (!isRefreshing) setLoading(true);
    setError(null);

    const result = await getContacts();

    if (result.success && result.data) {
      setContacts(result.data);
    } else {
      setError(result.error || 'Failed to load contacts');
    }

    setLoading(false);
    if (isRefreshing) setRefreshing(false);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchContacts(true);
  };

  const cardStyle = {
    backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#FFFFFF',
    borderColor: colorScheme === 'dark' ? '#2C2C2E' : '#E5E5EA',
  };

  if (loading) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
        <ThemedText style={styles.loadingText}>Loading contacts...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.centerContainer}>
        <IconSymbol size={60} name="exclamationmark.triangle.fill" color={Colors[colorScheme ?? 'light'].tint} />
        <ThemedText type="subtitle" style={styles.errorTitle}>Error Loading Contacts</ThemedText>
        <ThemedText style={styles.errorText}>{error}</ThemedText>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}
          onPress={() => fetchContacts()}
        >
          <ThemedText style={styles.retryButtonText}>Retry</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <ThemedView style={styles.header}>
        <IconSymbol size={60} name="person.3.fill" color={Colors[colorScheme ?? 'light'].tint} />
        <ThemedText type="title" style={styles.title}>My Contacts</ThemedText>
        <ThemedText style={styles.subtitle}>{contacts.length} contacts saved</ThemedText>
      </ThemedView>

      {contacts.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <IconSymbol size={80} name="person.crop.circle.badge.plus" color={Colors[colorScheme ?? 'light'].icon} />
          <ThemedText type="subtitle" style={styles.emptyTitle}>No Contacts Yet</ThemedText>
          <ThemedText style={styles.emptyText}>Add your first contact to get started</ThemedText>
        </ThemedView>
      ) : (
        <ThemedView style={styles.listContainer}>
          {contacts.map((contact) => (
            <TouchableOpacity
              key={contact.id}
              style={[styles.contactCard, cardStyle]}
              activeOpacity={0.7}
            >
              <View style={styles.avatarContainer}>
                <View style={[styles.avatar, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}>
                  <ThemedText style={styles.avatarText}>
                    {contact.personName.split(' ').map(n => n[0]).join('')}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.contactInfo}>
                <ThemedText type="defaultSemiBold" style={styles.contactName}>
                  {contact.personName}
                </ThemedText>
                
                <View style={styles.infoRow}>
                  <IconSymbol size={14} name="envelope.fill" color={Colors[colorScheme ?? 'light'].icon} />
                  <ThemedText style={styles.contactDetail}>{contact.personEmail}</ThemedText>
                </View>

                {contact.personMobile && (
                  <View style={styles.infoRow}>
                    <IconSymbol size={14} name="phone.fill" color={Colors[colorScheme ?? 'light'].icon} />
                    <ThemedText style={styles.contactDetail}>{contact.personMobile}</ThemedText>
                  </View>
                )}

                {contact.designation && (
                  <View style={styles.infoRow}>
                    <IconSymbol size={14} name="briefcase.fill" color={Colors[colorScheme ?? 'light'].icon} />
                    <ThemedText style={styles.contactDetail}>{contact.designation}</ThemedText>
                  </View>
                )}
              </View>

              <TouchableOpacity style={styles.actionButton}>
                <IconSymbol size={20} name="chevron.right" color={Colors[colorScheme ?? 'light'].icon} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </ThemedView>
      )}

      <ThemedView style={styles.emptySpace} />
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
  listContainer: {
    padding: 16,
  },
  contactCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  contactInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  contactName: {
    fontSize: 16,
    marginBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  contactDetail: {
    fontSize: 13,
    opacity: 0.7,
  },
  actionButton: {
    justifyContent: 'center',
    paddingLeft: 8,
  },
  emptySpace: {
    height: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    opacity: 0.7,
  },
  errorTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  errorText: {
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
    marginTop: 40,
  },
  emptyTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    opacity: 0.7,
    textAlign: 'center',
  },
});
