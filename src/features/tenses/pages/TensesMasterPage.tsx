import React from 'react';
import { useTensesMaster } from '../hooks/useTensesMaster';
import { ChalkboardHero } from '../components/ChalkboardHero';
import { TenseControlsBar } from '../components/TenseControlsBar';
import { TenseCard } from '../components/TenseCard';
import { SubjectViewCard } from '../components/SubjectViewCard';
import { TranslationSettingsPanel } from '../components/TranslationSettingsPanel';
import { TENSES, formulaSegs } from '../engine/grammarEngine';
import { SUBJECTS } from '../data/verbData';

export const TensesMasterPage: React.FC = () => {
  const {
    sentence,
    setSentence,
    parseState,
    errorMsg,
    warningMsg,

    view,
    setView,
    category,
    setCategory,
    selectedTense,
    setSelectedTense,
    voice,
    setVoice,
    effectiveVoice,
    speech,
    setSpeech,
    lang,
    setLang,

    subjKey,
    setSubjKey,
    customSubj,
    setCustomSubj,
    customPlural,
    setCustomPlural,

    v1,
    v2,
    v3,
    ing,
    meaning,
    rest,
    setV2,
    setV3,
    setIng,
    setRest,
    handleV1Change,

    speakerGender,
    setSpeakerGender,
    sincePhrase,
    setSincePhrase,
    shallOption,
    setShallOption,
    subjGender,
    setSubjGender,
    objGender,
    setObjGender,
    objNumber,
    setObjNumber,

    overrides,
    handleOverrideChange,
    setOverrides,

    colorHighlight,
    setColorHighlight,
    copiedText,

    applySentence,
    handleSpeak,
    handleCopy
  } = useTensesMaster();

  // Filtered tenses for By Tense view
  const visibleTenses = TENSES.filter(t => category === 'all' || t.cat === category);

  // Selected tense definition for By Subject view
  const currentTenseDef = TENSES.find(t => t.id === selectedTense) || TENSES[0];

  // Subject list for By Subject view
  const allSubjectDefs = [...SUBJECTS];
  if (subjKey === '__custom' && customSubj.trim()) {
    allSubjectDefs.push({
      k: '__custom',
      subj: customSubj.trim(),
      po: customPlural ? 'pl' : 'sg'
    });
  }

  const activeTenseFormulaChips = formulaSegs(currentTenseDef.id, 'pos', effectiveVoice);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. Chalkboard Hero Section */}
      <ChalkboardHero
        sentence={sentence}
        setSentence={setSentence}
        onSubmit={s => applySentence(s, true)}
        errorMsg={errorMsg}
        warningMsg={warningMsg}
        subjKey={subjKey}
        setSubjKey={setSubjKey}
        customSubj={customSubj}
        setCustomSubj={setCustomSubj}
        customPlural={customPlural}
        setCustomPlural={setCustomPlural}
        v1={v1}
        v2={v2}
        v3={v3}
        ing={ing}
        meaning={meaning}
        rest={rest}
        onV1Change={handleV1Change}
        setV2={setV2}
        setV3={setV3}
        setIng={setIng}
        setRest={setRest}
      />

      {/* 2. Interactive Sticky Control Bar */}
      <TenseControlsBar
        view={view}
        setView={setView}
        category={category}
        setCategory={setCategory}
        selectedTense={selectedTense}
        setSelectedTense={setSelectedTense}
        voice={voice}
        setVoice={setVoice}
        speech={speech}
        setSpeech={setSpeech}
        lang={lang}
        setLang={setLang}
        colorHighlight={colorHighlight}
        setColorHighlight={setColorHighlight}
      />

      {/* 3. Tense Cards or Subject Cards Grid */}
      {view === 'tense' ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {visibleTenses.map(tense => (
            <TenseCard
              key={tense.id}
              tense={tense}
              parseState={parseState}
              voice={effectiveVoice}
              speech={speech}
              lang={lang}
              speakerGender={speakerGender}
              sincePhrase={sincePhrase}
              shallOption={shallOption}
              subjGender={subjGender}
              objGender={objGender}
              objNumber={objNumber}
              overrides={overrides}
              colorHighlight={colorHighlight}
              copiedText={copiedText}
              onSpeak={handleSpeak}
              onCopy={handleCopy}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header banner for selected tense in By Subject view */}
          <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-accent text-accent-fg font-mono">
                By Subject View
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-fg mt-1">
                {currentTenseDef.en}{' '}
                <span className="font-urdu text-lg sm:text-xl text-muted font-normal" dir="rtl">
                  ({currentTenseDef.ur})
                </span>
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Urdu identification sign:{' '}
                <b className="font-urdu text-fg" dir="rtl">
                  {currentTenseDef.recog}
                </b>
              </p>
            </div>

            <div className="bg-surface2/60 border border-line rounded-xl p-3 flex flex-col gap-1 max-w-md">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-muted">
                Formula ({effectiveVoice === 'passive' ? 'Passive' : 'Active'})
              </span>
              <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
                {activeTenseFormulaChips.map((chip, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && chip.r !== 'p' && <span className="text-muted/60">+</span>}
                    <span className={`w r-${chip.r}`}>{chip.t}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Cards for each subject */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {allSubjectDefs.map(sDef => (
              <SubjectViewCard
                key={sDef.k}
                tense={currentTenseDef}
                subjDef={sDef}
                v1={v1}
                rest={rest}
                dirtyForms={{ v2, v3, ing }}
                voice={effectiveVoice}
                speech={speech}
                lang={lang}
                speakerGender={speakerGender}
                sincePhrase={sincePhrase}
                shallOption={shallOption}
                subjGender={subjGender}
                objGender={objGender}
                objNumber={objNumber}
                overrides={overrides}
                colorHighlight={colorHighlight}
                copiedText={copiedText}
                onSpeak={handleSpeak}
                onCopy={handleCopy}
              />
            ))}
          </div>
        </div>
      )}

      {/* 4. Translation and Fine-Tuning Settings Panel */}
      <TranslationSettingsPanel
        parseState={parseState}
        speakerGender={speakerGender}
        setSpeakerGender={setSpeakerGender}
        sincePhrase={sincePhrase}
        setSincePhrase={setSincePhrase}
        shallOption={shallOption}
        setShallOption={setShallOption}
        subjGender={subjGender}
        setSubjGender={setSubjGender}
        objGender={objGender}
        setObjGender={setObjGender}
        objNumber={objNumber}
        setObjNumber={setObjNumber}
        overrides={overrides}
        onOverrideChange={handleOverrideChange}
        onResetOverrides={() => setOverrides({ ur: {}, hi: {} })}
      />

      {/* 5. Educational and Linguistic Note */}
      <footer className="text-xs text-muted/80 leading-relaxed text-center max-w-3xl mx-auto pt-4 border-t border-line/60">
        English and Urdu/Hindi sentences are generated using our rule-based grammar and translation engine without external whole-sentence machine translation APIs. Common vocabulary and irregular verbs are built-in. Teachers and students are encouraged to review grammar rules and fine-tune vocabulary above.
      </footer>
    </div>
  );
};
