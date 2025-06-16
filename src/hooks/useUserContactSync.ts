
import { useState, useCallback } from 'react';
import { User } from '@/types';
import { Contact } from '@/types';
import { users } from '@/data/users';
import { contacts } from '@/data/contacts';
import { useToast } from '@/components/ui/use-toast';

interface SyncResult {
  success: boolean;
  matched: number;
  created: number;
  updated: number;
  errors: string[];
}

export function useUserContactSync() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const syncUsersToContacts = useCallback(async (): Promise<SyncResult> => {
    setIsLoading(true);
    const result: SyncResult = {
      success: false,
      matched: 0,
      created: 0,
      updated: 0,
      errors: []
    };

    try {
      const existingContacts = [...contacts];
      
      for (const user of users) {
        // Chercher un contact existant avec le même email
        const existingContact = existingContacts.find(
          contact => contact.email.toLowerCase() === user.email.toLowerCase()
        );

        if (existingContact) {
          // Mettre à jour le contact existant avec les données utilisateur
          existingContact.firstName = user.firstName;
          existingContact.lastName = user.lastName;
          existingContact.phone = user.phone;
          existingContact.gender = user.gender;
          existingContact.company = existingContact.company || user.role;
          result.updated++;
        } else {
          // Créer un nouveau contact basé sur l'utilisateur
          const newContact: Contact = {
            id: `sync-${user.id}`,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            avatar: user.avatar,
            email: user.email,
            company: user.role,
            status: 'active',
            gender: user.gender
          };
          existingContacts.push(newContact);
          result.created++;
        }
        result.matched++;
      }

      result.success = true;
      return result;
    } catch (error) {
      result.errors.push(error instanceof Error ? error.message : 'Erreur inconnue');
      return result;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const syncContactsToUsers = useCallback(async (): Promise<SyncResult> => {
    setIsLoading(true);
    const result: SyncResult = {
      success: false,
      matched: 0,
      created: 0,
      updated: 0,
      errors: []
    };

    try {
      const existingUsers = [...users];
      
      for (const contact of contacts) {
        // Chercher un utilisateur existant avec le même email
        const existingUser = existingUsers.find(
          user => user.email.toLowerCase() === contact.email.toLowerCase()
        );

        if (existingUser) {
          // Mettre à jour l'utilisateur existant avec les données contact
          existingUser.firstName = contact.firstName;
          existingUser.lastName = contact.lastName;
          existingUser.phone = contact.phone;
          existingUser.gender = contact.gender;
          result.updated++;
        } else {
          // Créer un nouvel utilisateur basé sur le contact
          const newUser: User = {
            id: `sync-${contact.id}`,
            firstName: contact.firstName,
            lastName: contact.lastName,
            avatar: contact.avatar,
            email: contact.email,
            phone: contact.phone,
            role: contact.company || 'Contact',
            gender: contact.gender
          };
          existingUsers.push(newUser);
          result.created++;
        }
        result.matched++;
      }

      result.success = true;
      return result;
    } catch (error) {
      result.errors.push(error instanceof Error ? error.message : 'Erreur inconnue');
      return result;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const showSyncResult = useCallback((result: SyncResult, direction: 'users-to-contacts' | 'contacts-to-users') => {
    const directionText = direction === 'users-to-contacts' 
      ? 'utilisateurs vers contacts' 
      : 'contacts vers utilisateurs';

    if (result.success) {
      toast({
        title: "Synchronisation réussie",
        description: `${directionText}: ${result.matched} éléments traités, ${result.created} créés, ${result.updated} mis à jour`,
      });
    } else {
      toast({
        title: "Erreur de synchronisation",
        description: `Échec de la synchronisation ${directionText}: ${result.errors.join(', ')}`,
        variant: "destructive",
      });
    }
  }, [toast]);

  return {
    isLoading,
    syncUsersToContacts,
    syncContactsToUsers,
    showSyncResult
  };
}
