import { useState } from "react";
import React from 'react';

type Mode = "upload" | "results";

function App() {
  const [mode, setMode] = useState<Mode>("upload");

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50">
      {/* Шапка */}
      <header className="border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">
            People Counter<span className="text-indigo-400">.AI</span>
          </h1>
          <span className="text-xs text-slate-400">
            Video analytics dashboard
          </span>
        </div>
      </header>

      {/* Контент */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {mode === "upload" ? (
          <UploadScreen onDone={() => setMode("results")} />
        ) : (
          <ResultsScreen onBack={() => setMode("upload")} />
        )}
      </main>
    </div>
  );
}

type UploadScreenProps = {
  onDone: () => void;
};

function UploadScreen({ onDone }: UploadScreenProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStart = () => {
    if (!file) return;
    setIsProcessing(true);
    let p = 0;

    // Псевдо-прогресс, вместо реального API
    const id = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        setIsProcessing(false);
        onDone(); // переходим к экрану результатов
      }
    }, 200);
  };

  const handleCancel = () => {
    setIsProcessing(false);
    setProgress(0);
    // сюда потом добавишь запрос на отмену обработки
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr,1.3fr] gap-6">
      {/* Левая карточка — загрузка и управление */}
      <section className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 shadow-lg">
        <h2 className="text-lg font-semibold mb-1">Загрузка видео</h2>
        <p className="text-sm text-slate-400 mb-4">
          Выберите файл с камеры, затем запустите обработку.
        </p>

        {/* Область выбора файла */}
        <label className="block border-2 border-dashed border-slate-600 hover:border-indigo-400 transition rounded-xl p-6 text-center cursor-pointer mb-4 bg-slate-900/40">
          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setFile(f);
            }}
            disabled={isProcessing}
          />
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-medium">
              {file ? "Выбран файл:" : "Перетащите файл сюда или нажмите для выбора"}
            </span>
            {file ? (
              <span className="text-xs text-slate-300">
                {file.name}
              </span>
            ) : (
              <span className="text-xs text-slate-500">
                Поддерживаются стандартные форматы (mp4, mov и т.д.)
              </span>
            )}
          </div>
        </label>

        {/* Кнопки */}
        <div className="flex flex-wrap gap-3 mb-4">
          <button
            onClick={handleStart}
            disabled={!file || isProcessing}
            className="px-4 py-2 rounded-lg text-sm font-medium
                       bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-600
                       disabled:cursor-not-allowed transition"
          >
            {isProcessing ? "Обработка…" : "Начать обработку"}
          </button>

          <button
            onClick={handleCancel}
            disabled={!isProcessing}
            className="px-4 py-2 rounded-lg text-sm font-medium
                       border border-slate-600 text-slate-200
                       hover:bg-slate-700 disabled:opacity-40
                       disabled:cursor-not-allowed transition"
          >
            Отменить
          </button>

          {file && !isProcessing && progress === 0 && (
            <span className="text-xs text-slate-400 self-center">
              Файл выбран, нажмите «Начать обработку».
            </span>
          )}
        </div>

        {/* Прогресс-бар */}
        {(isProcessing || progress > 0) && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Прогресс обработки</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-indigo-500 transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Правая карточка — подсказки/описание */}
      <aside className="bg-slate-800/40 border border-slate-700 rounded-2xl p-5 text-sm space-y-3">
        <h3 className="text-sm font-semibold">Как это работает</h3>
        <p className="text-slate-400">
          Система анализирует видео, извлекает кадры, детектирует людей,
          строит треки движения и считает входы/выходы через виртуальную линию.
        </p>
        <ul className="list-disc list-inside text-slate-400 space-y-1">
          <li>Видео дискретизируется до 6–10 кадров в секунду</li>
          <li>На каждом кадре ищутся люди (bbox person)</li>
          <li>Треки связывают объекты между кадрами</li>
          <li>Фиксируются IN/OUT при пересечении линии</li>
        </ul>
        <p className="text-xs text-slate-500">
          После завершения обработки вы перейдёте к экрану с итоговыми
          метриками и отчётом.
        </p>
      </aside>
    </div>
  );
}

type ResultsScreenProps = {
  onBack: () => void;
};

function ResultsScreen({ onBack }: ResultsScreenProps) {
  // Заглушка для демонстрации
  const mock = {
    filename: "camera_01_entrance.mp4",
    duration: "00:12:34",
    processingTime: "00:01:05",
    totalIn: 154,
    totalOut: 147,
    totalDetections: 920,
    peakInterval: "18:00–19:00",
  };

  return (
    <div className="space-y-6">
      {/* Верхняя строка: заголовок + кнопка назад */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">
            Результаты обработки
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Файл: <span className="text-slate-200">{mock.filename}</span> ·{" "}
            Длительность видео: {mock.duration} · Время обработки:{" "}
            {mock.processingTime}
          </p>
        </div>

        <button
          onClick={onBack}
          className="px-3 py-1.5 rounded-lg border border-slate-600 
                   text-xs text-slate-200 hover:bg-slate-700 transition"
        >
          Загрузить другое видео
        </button>
      </div>

      {/* Карточки метрик */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Входы (IN)" value={mock.totalIn} accent="text-emerald-400" />
        <MetricCard label="Выходы (OUT)" value={mock.totalOut} accent="text-rose-400" />
        <MetricCard label="Всего детекций" value={mock.totalDetections} accent="text-indigo-400" />
        <MetricCard label="Пик посещаемости" value={mock.peakInterval} accent="text-amber-300" isText />
      </section>

      {/* Блок отчётов */}
      <section className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-sm">
          <h3 className="font-semibold mb-1">Отчёты и экспорт</h3>
          <p className="text-slate-400">
            Вы можете выгрузить данные анализа для дальнейшей обработки
            во внешних системах (Excel, BI-платформы и т.п.).
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium
                       bg-indigo-500 hover:bg-indigo-400 transition"
          >
            Скачать CSV
          </button>
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium
                       border border-slate-600 hover:bg-slate-700 transition"
          >
            Скачать JSON
          </button>
        </div>
      </section>
    </div>
  );
}

type MetricCardProps = {
  label: string;
  value: string | number;
  accent?: string;
  isText?: boolean;
};

function MetricCard({
  label,
  value,
  accent = "text-indigo-400",
  isText,
}: MetricCardProps) {
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-4 flex flex-col gap-1">
      <span className="text-xs text-slate-400">{label}</span>
      <span className={`text-xl font-semibold ${accent}`}>{value}</span>
      {!isText && (
        <span className="text-[11px] text-slate-500">
          Значение рассчитано по всей длительности видео
        </span>
      )}
    </div>
  );
}

export default App;
