export function FindPlayer({ defaultValue, error }: { defaultValue?: string; error?: string }) {
  return (
    <form action="/player" className="w-full flex flex-col gap-2">
      <label htmlFor="profile" className="text-sm text-slate-300">
        Look up any public Steam profile
      </label>
      <div className="flex gap-2">
        <input
          id="profile"
          name="profile"
          type="text"
          required
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          defaultValue={defaultValue}
          placeholder="Profile link or custom name"
          aria-describedby={error ? "profile-error" : undefined}
          aria-invalid={error ? true : undefined}
          className="flex-1 min-w-0 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-base text-white placeholder-slate-500 focus:outline-none focus:border-slate-400"
        />
        <button
          type="submit"
          className="shrink-0 font-medium px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition-colors"
        >
          Look up
        </button>
      </div>
      {error && (
        <p id="profile-error" className="text-sm text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
