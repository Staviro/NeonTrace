class NeonTrace {
  constructor(options = {}) {
    this.prefix = options.prefix || "NEON";
    this.level = options.level || "debug";
    this.levels = { debug: 0, info: 1, warn: 2, error: 3 };

    this.styles = {
      debug: "color: #6c757d; font-weight: bold;",
      info: "color: #00d4ff; font-weight: bold; text-shadow: 0 0 5px #00d4ff;",
      success:
        "color: #39ff14; font-weight: bold; text-shadow: 0 0 5px #39ff14;",
      warn: "color: #ff9e00; font-weight: bold; text-shadow: 0 0 5px #ff9e00;",
      error: "color: #ff3131; font-weight: bold; text-shadow: 0 0 5px #ff3131;",
    };
  }

  _shouldLog(type) {
    const currentLevel = this.levels[this.level] || 0;
    const targetLevel = this.levels[type] || 0;
    return targetLevel >= currentLevel;
  }

  _print(type, msg, args) {
    if (!this._shouldLog(type)) return;
    const _prefix = args["prefix"] ?? this.prefix;
    delete args["prefix"];
    console.log(
      `%c⚡${_prefix} %c ${type.toUpperCase()} %c${msg}`,
      "color: #fff; background: #444; padding: 2px 5px; border-radius: 16px;",
      this.styles[type],
      "color: inherit; font-weight: normal;",
      Object.keys(args).length > 0 ? args : "",
    );
  }

  debug(m, { ...a } = {}) {
    this._print("debug", m, a);
  }
  info(m, { ...a } = {}) {
    this._print("info", m, a);
  }
  success(m, { ...a } = {}) {
    this._print("success", m, a);
  }
  warn(m, { ...a } = {}) {
    this._print("warn", m, a);
  }
  error(m, { ...a } = {}) {
    this._print("error", m, a);
  }
}
