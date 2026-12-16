import View from './View.js';
import { formatPrice, formatDate, formatDuration }
    from '../helpers/format.js';

// Booking summary. Only the text of existing elements changes
// (targeted updates), so the form next to it is never touched.
class SummaryView extends View {
    _parentElement = document.querySelector('.booking-summary');

    render({ selectedPackage, count, price, total, date, timeLabel }) {
        if (!this._parentElement) return;

        const set = (id, text) => {
            document.getElementById(id).textContent = text;
        };

        set('summaryName',
            selectedPackage?.name ?? 'No package selected');
        set('summaryDuration', selectedPackage
            ? `${formatDuration(selectedPackage.duration)} | ${selectedPackage.level}`
            : 'Select a package to continue.');
        set('summaryPrice', formatPrice(price));
        set('summaryParticipants', count);
        set('summaryDate', formatDate(date));
        set('summaryTime', timeLabel || 'Not selected');
        set('summaryTotal', formatPrice(total));

        const image = document.getElementById('summaryImage');

        if (selectedPackage?.image) {
            image.src = selectedPackage.image;
            image.alt = selectedPackage.name;
            image.hidden = false;
        } else {
            image.removeAttribute('src');
            image.hidden = true;
        }
    }
}

export default new SummaryView();
