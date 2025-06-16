
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useUserContactSync } from '@/hooks/useUserContactSync';
import { RefreshCw, Users, UserCheck, ArrowRight, ArrowLeft } from 'lucide-react';

interface SyncUserContactDialogProps {
  trigger?: React.ReactNode;
}

export function SyncUserContactDialog({ trigger }: SyncUserContactDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoading, syncUsersToContacts, syncContactsToUsers, showSyncResult } = useUserContactSync();

  const handleSyncUsersToContacts = async () => {
    const result = await syncUsersToContacts();
    showSyncResult(result, 'users-to-contacts');
    if (result.success) {
      setIsOpen(false);
    }
  };

  const handleSyncContactsToUsers = async () => {
    const result = await syncContactsToUsers();
    showSyncResult(result, 'contacts-to-users');
    if (result.success) {
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Synchroniser
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Synchronisation Utilisateurs ↔ Contacts
          </DialogTitle>
          <DialogDescription>
            Synchronisez automatiquement les données entre vos utilisateurs et vos contacts.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="h-5 w-5" />
                <ArrowRight className="h-4 w-4" />
                <UserCheck className="h-5 w-5" />
                Utilisateurs → Contacts
              </CardTitle>
              <CardDescription>
                Créer ou mettre à jour les contacts à partir des données utilisateurs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <p>• Les utilisateurs sans contact correspondant seront ajoutés</p>
                <p>• Les contacts existants seront mis à jour avec les données utilisateur</p>
                <p>• La correspondance se fait par adresse email</p>
              </div>
              <Button 
                onClick={handleSyncUsersToContacts}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Synchronisation...' : 'Synchroniser Utilisateurs → Contacts'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <UserCheck className="h-5 w-5" />
                <ArrowLeft className="h-4 w-4" />
                <Users className="h-5 w-5" />
                Contacts → Utilisateurs
              </CardTitle>
              <CardDescription>
                Créer ou mettre à jour les utilisateurs à partir des données contacts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <p>• Les contacts sans utilisateur correspondant seront ajoutés</p>
                <p>• Les utilisateurs existants seront mis à jour avec les données contact</p>
                <p>• La correspondance se fait par adresse email</p>
              </div>
              <Button 
                onClick={handleSyncContactsToUsers}
                disabled={isLoading}
                variant="outline"
                className="w-full"
              >
                {isLoading ? 'Synchronisation...' : 'Synchroniser Contacts → Utilisateurs'}
              </Button>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Fermer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
