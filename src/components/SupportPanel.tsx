import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, CheckCircle } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import db from '../lib/shared/kliv-database.js';

interface SupportTicket {
  _row_id: number;
  subject: string;
  message: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
  created_at: string;
  response?: string;
}

export const SupportPanel = () => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const { data } = await db.query('support_tickets', {
        order: '-created_at'
      });
      setTickets(data || []);
    } catch (error) {
      console.error('Error loading tickets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!subject.trim() || !message.trim()) {
      toast.error('Ju lutem plotësoni të gjitha fushat');
      return;
    }

    setIsSubmitting(true);

    try {
      await db.insert('support_tickets', {
        subject,
        message,
        status: 'open',
        created_at: new Date().toISOString(),
      });

      toast.success(t('ticketCreated'));
      setSubject('');
      setMessage('');
      await loadTickets();
    } catch (error) {
      console.error('Error creating ticket:', error);
      toast.error(t('errorOccurred'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-blue-400';
      case 'pending': return 'text-yellow-400';
      case 'resolved': return 'text-green-400';
      case 'closed': return 'text-gray-400';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'open': return t('open');
      case 'pending': return t('pending');
      case 'resolved': return t('resolved');
      case 'closed': return t('closed');
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg shadow-purple-500/20">
          <MessageSquare className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            {t('supportTitle')}
          </h2>
          <p className="text-sm text-muted-foreground">Na kontaktoni për ndihmë</p>
        </div>
      </div>

      {/* Create New Ticket */}
      <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-purple-400" />
          {t('createTicket')}
        </h3>

        <div className="space-y-4">
          <div>
            <Label htmlFor="subject" className="text-sm text-muted-foreground">
              {t('subject')} *
            </Label>
            <Input
              id="subject"
              type="text"
              placeholder="Përshkrimi i problemit..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              disabled={isSubmitting}
              className="bg-slate-900/50 border-purple-500/20"
            />
          </div>

          <div>
            <Label htmlFor="message" className="text-sm text-muted-foreground">
              {t('message')} *
            </Label>
            <Textarea
              id="message"
              placeholder="Shkruani detajet e problemit këtu..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSubmitting}
              rows={5}
              className="bg-slate-900/50 border-purple-500/20 resize-none"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/20"
          >
            {isSubmitting ? (
              t('loading')
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                {t('send')}
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Existing Tickets */}
      <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-purple-400" />
          Tiketat e Mia
        </h3>

        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">{t('loading')}</div>
        ) : tickets.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Nuk keni tikete akoma
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket._row_id}
                className="bg-slate-900/50 rounded-lg border border-purple-500/20 p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-foreground">{ticket.subject}</h4>
                  <span className={`text-xs font-medium ${getStatusColor(ticket.status)}`}>
                    {getStatusLabel(ticket.status)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{ticket.message}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {new Date(ticket.created_at).toLocaleDateString('sq-AL', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {ticket.response && (
                    <span className="text-green-400">✓ Përgjigjur</span>
                  )}
                </div>
                {ticket.response && (
                  <div className="mt-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <p className="text-sm text-green-400">{ticket.response}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact Info */}
      <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Kontakt</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>Email: support@tvkudo.com</p>
          <p>WhatsApp: +355 XX XXX XXXX</p>
          <p className="pt-2">Ora e punës: 09:00 - 18:00</p>
        </div>
      </div>
    </div>
  );
};
