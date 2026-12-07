import { useRef, useState } from 'react';
import Logo from './Logo';
import imageCompression from 'browser-image-compression';

const params = {
  width: '720',
  height: '1280',
  format: 'image/jpeg',
};

const field =
  'w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft';
const label = 'mb-1 block text-xs font-medium uppercase tracking-wide text-subtle';

export default function App() {
  const [resizedImages, setResizedImages] = useState([]);
  const [sizes, setSizes] = useState(params);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  const handleSizesChange = (e) => {
    const { name, value } = e.target;
    setSizes({ ...sizes, [name]: value });
  };

  const handleFilesChange = async (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;
    setIsLoading(true);
    setError(null);
    try {
      const converted = await Promise.all(
        files.map(async (file, index) => {
          const options = {
            maxWidthOrHeight: Math.max(sizes.width || 1290, sizes.height || 1920),
            initialQuality: 1,
            fileType: sizes.format || 'image/jpeg',
          };

          const compressedFile = await imageCompression(file, options);
          const imageUrl = URL.createObjectURL(compressedFile);

          // Расширение принудительно .jpg для JPEG: иначе файл уезжает к
          // человеку с расширением исходника и не открывается там, куда его
          // грузят.
          const extension =
            options.fileType === 'image/jpeg'
              ? 'jpg'
              : options.fileType.split('/')[1];

          return {
            imageUrl,
            id: `${Date.now()}-${index}`,
            name: file.name.replace(/\.[^/.]+$/, '') + '.' + extension,
            size: compressedFile.size,
          };
        })
      );

      setResizedImages((prev) => [...prev, ...converted]);
    } catch (e) {
      // Молчаливый провал оставлял человека с пустым экраном и без подсказки,
      // что делать дальше.
      console.error('Error resizing images:', e);
      setError('Could not convert these files. Try other images.');
    }
    setIsLoading(false);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-4 py-8">
      <Logo />

      <section className="card p-4 sm:p-6" ref={containerRef}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className={label}>Images</span>
            <input
              type="file"
              accept="image/*"
              name="images"
              onChange={handleFilesChange}
              multiple
              className="w-full cursor-pointer rounded-control border border-line bg-surface px-3 py-[7px] text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-sm file:text-white hover:file:bg-accent-hover"
            />
          </div>
          <div>
            <label className={label} htmlFor="width">
              Width
            </label>
            <input
              id="width"
              type="number"
              name="width"
              value={sizes.width}
              onChange={handleSizesChange}
              className={field}
            />
          </div>
          <div>
            <label className={label} htmlFor="height">
              Height
            </label>
            <input
              id="height"
              type="number"
              name="height"
              value={sizes.height}
              onChange={handleSizesChange}
              className={field}
            />
          </div>
          <div>
            <label className={label} htmlFor="format">
              Format
            </label>
            <select
              id="format"
              name="format"
              value={sizes.format}
              onChange={handleSizesChange}
              className={field}
            >
              <option value="image/jpeg">JPG</option>
              <option value="image/png">PNG</option>
              <option value="image/webp">WEBP</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          {isLoading && (
            <>
              <span className="loader" aria-hidden />
              <span className="text-sm text-muted">Converting…</span>
            </>
          )}
          {!isLoading && resizedImages.length > 0 && (
            <button
              type="button"
              onClick={() => setResizedImages([])}
              className="rounded-control border border-line bg-surface px-3 py-1.5 text-xs text-muted hover:border-accent-border hover:text-ink"
            >
              Clear all
            </button>
          )}
          {error && <span className="text-sm text-danger">{error}</span>}
        </div>
      </section>

      {resizedImages.length > 0 && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resizedImages.map((image) => (
            <figure key={image.id} className="card overflow-hidden">
              <img
                src={image.imageUrl}
                alt={image.name}
                className="h-56 w-full bg-sunken object-cover"
              />
              <figcaption className="flex flex-col gap-2 p-3">
                <span className="truncate text-sm font-medium text-ink">
                  {image.name}
                </span>
                <span className="text-xs text-subtle">
                  {(image.size / 1024 / 1024).toFixed(2)} MB
                </span>
                <div className="flex gap-2">
                  <a
                    href={image.imageUrl}
                    download={image.name}
                    className="flex-1 rounded-control bg-accent px-3 py-2 text-center text-sm font-medium text-white hover:bg-accent-hover"
                  >
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => window.open('https://pixlr.com/e', '_blank')}
                    className="rounded-control border border-line bg-surface px-3 py-2 text-sm text-muted hover:border-accent-border hover:text-ink"
                  >
                    Editor
                  </button>
                </div>
              </figcaption>
            </figure>
          ))}
        </section>
      )}
    </main>
  );
}
