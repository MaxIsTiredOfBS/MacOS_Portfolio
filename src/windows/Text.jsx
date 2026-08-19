import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const Text = () => {
  const { windows } = useWindowStore();
  const data = windows.txtfile.data;

  if (!data) return null;

  const { name, image, subtitle, description = [] } = data;

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
        <h2>{name}</h2>
      </div>

      <article className="p-6 space-y-4 bg-white">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-full object-cover rounded-md"
          />
        )}
        {subtitle && <h3 className="text-lg font-semibold">{subtitle}</h3>}
        <div className="space-y-3 text-sm text-gray-700">
          {description.map((paragraph, index) => (
            <p key={`${name}-${index}`}>{paragraph}</p>
          ))}
        </div>
      </article>
    </>
  );
};

const TextWindow = WindowWrapper(Text, "txtfile");

export default TextWindow;
