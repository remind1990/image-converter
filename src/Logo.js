/**
 * Заголовок страницы.
 *
 * Был анимированный градиентный текст (фиолетовый → розовый → жёлтый, бегущая
 * заливка). Градиентный текст читается хуже обычного, а бесконечная анимация
 * тянет взгляд на себя всё время, пока человек работает с файлами.
 */
export default function Logo() {
  return (
    <header className="flex flex-col items-center gap-1 text-center">
      <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Sunrise Image Converter
      </h1>
      <p className="text-sm text-muted">
        Resize and convert photos right in the browser — nothing is uploaded
        anywhere.
      </p>
    </header>
  );
}
