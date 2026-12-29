import { Link } from 'react-router-dom';
import { Bookmark, BookOpen } from 'lucide-react';
import { ALL_QUESTIONS } from '../data/units';
import { useProgress } from '../store/ProgressContext';
import { EmptyState, PageHeader } from '../components/ui';
import { QuestionCard } from '../components/QuestionCard';

export function BookmarksPage() {
  const { progress } = useProgress();
  const bookmarked = ALL_QUESTIONS.filter((question) => progress.bookmarks.includes(question.id));

  return (
    <div>
      <PageHeader
        eyebrow="Saved for revision"
        title="Bookmarks"
        description="All the questions you saved while studying. Remember, progress is saved automatically on this device."
        actions={<span className="chip"><Bookmark size={13} className="text-accent-strong" /> {bookmarked.length} saved</span>}
      />

      {bookmarked.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={22} />}
          title="No bookmarks yet"
          description="Tap “Save” on any question card while studying a unit or practising a question bank. It will appear here for quick revision."
          action={<Link to="/units" className="btn-primary"><BookOpen size={16} /> Browse units</Link>}
        />
      ) : (
        <div className="space-y-3">
          {bookmarked.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>
      )}
    </div>
  );
}
