import { Deck } from '../../../ts/enums/Deck';
import { TranslationType } from '../useTranslations';

export const de: TranslationType = {
    choose: 'Wählen',
    close: 'Schließen',
    complete: 'Fertig',
    continue: 'Fortsetzen',
    deck: 'Deck',
    deck_names: {
        [Deck.Numbers1]: 'Zahlen 1',
        [Deck.Numbers2]: 'Zahlen 2',
        [Deck.Numbers3]: 'Zahlen 3',
        [Deck.Animals1]: 'Tiere 1',
        [Deck.Food1]: 'Essen 1',
        [Deck.Feelings1]: 'Gefühle 1',
        [Deck.Prepositions1]: 'Präpositionen 1',
        [Deck.ShapesAndColors1]: 'Formen und Farben 1',
    },
    female: 'Weiblich',
    gender: 'Geschlecht',
    gender_modal_text:
        'Einige Sprachen beeinflussen die Wörter oder Konjugationen, die sie verwenden, abhängig vom Geschlecht des Sprechers und/oder des Antwortenden.',
    help: 'Hilfe',
    learning: 'Lernen',
    level: 'Niveau',
    level_select: 'Niveau auswählen',
    male: 'Männlich',
    next_level: 'Nächstes Niveau',
    options: {
        all_progress_lost: 'aller Fortschritt in dieser Sitzung geht verloren',
        exit: 'AUSGANG',
        exit_to_home: 'Zum Start gehen?',
        options: 'Optionen',
        reset_profile: 'Profil und Fortschritt zurücksetzen?',
        reset_profile_warning:
            'WARNUNG: Dies wird alle Fortschritte und Errungenschaften zurücksetzen und kann nicht rückgängig gemacht werden.',
    },
    press: 'DRÜCKEN',
    reset: 'Zurücksetzen',
    save: 'Speichern',
    stars: 'Sterne',
    start: 'Start',
    streak: 'Serie',
    test: 'TEST',
    unlock_levels: 'Level freischalten',
    user_language: 'Benutzersprache',
    user_profile: 'Benutzerprofil',
};
