/**
 * 指定されたオブジェクトに現在のスタックトレースをキャプチャーするプロパティーを追加します。
 *
 * `Error.captureStackTrace()` を使用しますが、定義されていない場合は何もしません。
 *
 * @param targetObject スタックトレースを追加する対象のオブジェクトです。
 * @param constructorOpt スタックトレースから除外する関数の参照です。
 */
export default function tryCaptureStackTrace(
  // oxlint-disable-next-line quality/no-object-parameters -- Error.captureStackTrace() の第 1 引数型に合わせます。
  targetObject: object,
  // oxlint-disable-next-line typescript/no-unsafe-function-type -- Error.captureStackTrace() の第 2 引数型に合わせます。
  constructorOpt?: Function,
): void {
  if (typeof Error.captureStackTrace === "function") {
    Error.captureStackTrace(targetObject, constructorOpt);
  }
}
