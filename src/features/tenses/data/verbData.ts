import { SubjectItem } from '../types';

export const VERB_SRC = `
eat|ate|eaten|eating|کھانا
drink|drank|drunk|drinking|پینا
go|went|gone|going|جانا
come|came|come|coming|آنا
see|saw|seen|seeing|دیکھنا
read|read|read|reading|پڑھنا
write|wrote|written|writing|لکھنا
do|did|done|doing|کرنا
make|made|made|making|بنانا
take|took|taken|taking|لینا
give|gave|given|giving|دینا
get|got|got|getting|حاصل کرنا
know|knew|known|knowing|جاننا
think|thought|thought|thinking|سوچنا
say|said|said|saying|کہنا
tell|told|told|telling|بتانا
speak|spoke|spoken|speaking|بولنا
run|ran|run|running|دوڑنا
sit|sat|sat|sitting|بیٹھنا
stand|stood|stood|standing|کھڑا ہونا
sleep|slept|slept|sleeping|سونا
wake|woke|woken|waking|جاگنا
buy|bought|bought|buying|خریدنا
sell|sold|sold|selling|بیچنا
bring|brought|brought|bringing|لانا
build|built|built|building|تعمیر کرنا
cut|cut|cut|cutting|کاٹنا
put|put|put|putting|رکھنا
sing|sang|sung|singing|گانا
swim|swam|swum|swimming|تیرنا
drive|drove|driven|driving|گاڑی چلانا
ride|rode|ridden|riding|سواری کرنا
fly|flew|flown|flying|اڑنا / اڑانا
fall|fell|fallen|falling|گرنا
find|found|found|finding|ڈھونڈنا / پانا
keep|kept|kept|keeping|رکھنا / سنبھالنا
leave|left|left|leaving|چھوڑنا / روانہ ہونا
lose|lost|lost|losing|کھونا / ہارنا
meet|met|met|meeting|ملنا
pay|paid|paid|paying|ادا کرنا
send|sent|sent|sending|بھیجنا
spend|spent|spent|spending|خرچ کرنا
teach|taught|taught|teaching|پڑھانا
catch|caught|caught|catching|پکڑنا
hold|held|held|holding|تھامنا
hear|heard|heard|hearing|سننا
feel|felt|felt|feeling|محسوس کرنا
begin|began|begun|beginning|شروع کرنا
break|broke|broken|breaking|توڑنا
choose|chose|chosen|choosing|چننا
wear|wore|worn|wearing|پہننا
win|won|won|winning|جیتنا
throw|threw|thrown|throwing|پھینکنا
draw|drew|drawn|drawing|تصویر بنانا
grow|grew|grown|growing|اگانا / بڑھنا
forget|forgot|forgotten|forgetting|بھولنا
have|had|had|having|رکھنا
lend|lent|lent|lending|ادھار دینا
hide|hid|hidden|hiding|چھپانا
shake|shook|shaken|shaking|ہلانا
steal|stole|stolen|stealing|چرانا
understand|understood|understood|understanding|سمجھنا
rise|rose|risen|rising|اٹھنا / طلوع ہونا
burn|burnt|burnt|burning|جلانا
play|کھیلنا
work|کام کرنا
study|پڑھائی کرنا
walk|چلنا / سیر کرنا
talk|بات کرنا
help|مدد کرنا
cook|پکانا
bake|پکانا (تندور میں)
clean|صاف کرنا
wash|دھونا
open|کھولنا
close|بند کرنا
call|بلانا / فون کرنا
ask|پوچھنا
answer|جواب دینا
use|استعمال کرنا
like|پسند کرنا
love|محبت کرنا
want|چاہنا
need|ضرورت ہونا
watch|دیکھنا
listen|سننا
look|دیکھنا
start|شروع کرنا
finish|ختم کرنا
stay|ٹھہرنا
live|رہنا
visit|ملنے جانا
travel|سفر کرنا
laugh|ہنسنا
smile|مسکرانا
cry|رونا
jump|کودنا
dance|ناچنا
paint|رنگ کرنا
wait|انتظار کرنا
try|کوشش کرنا
carry|اٹھانا / لے جانا
plan|منصوبہ بنانا
type|ٹائپ کرنا
push|دھکیلنا
pull|کھینچنا
kick|ٹھوکر مارنا
pick|اٹھانا / چننا
order|آرڈر کرنا
enjoy|لطف اٹھانا
move|ہلنا / منتقل ہونا
change|بدلنا
turn|مڑنا / پھیرنا
follow|پیروی کرنا
create|تخلیق کرنا
decide|فیصلہ کرنا
invite|دعوت دینا
return|واپس آنا
reach|پہنچنا
arrive|پہنچنا
believe|یقین کرنا
remember|یاد رکھنا
show|دکھانا
join|شامل ہونا
fix|ٹھیک کرنا
repair|مرمت کرنا
climb|چڑھنا
brush|برش کرنا
serve|پیش کرنا
share|بانٹنا
shop|خریداری کرنا
mix|ملانا
plant|پودا لگانا
water|پانی دینا
collect|جمع کرنا
prepare|تیار کرنا
deliver|پہنچانا
copy|نقل کرنا
borrow|ادھار لینا
rain|بارش ہونا
hope|امید کرنا
fry|تلنا
stop|روکنا / رکنا
drop|گرانا
jog|ہلکی دوڑ لگانا
hug|گلے لگانا
clap|تالی بجانا
chat|گپ شپ کرنا
tap|تھپتھپانا
pray|دعا کرنا
recite|تلاوت کرنا
learn|سیکھنا
repeat|دہرانا
check|چیک کرنا
rest|آرام کرنا
`;

export const DOUBLE = new Set(['plan','stop','shop','drop','jog','hug','clap','chat','tap']);
export const INTR = new Set(['go','come','sleep','sit','stand','arrive','live','die','laugh','smile','cry','fall','wake','rise','wait','stay','travel','jump','rain','rest']);
export const PRON: Record<string, string> = { i:'I', we:'we', you:'you', they:'they', he:'he', she:'she', it:'it' };
export const OBJ_CASE: Record<string, string> = { I:'me', we:'us', you:'you', they:'them', he:'him', she:'her', it:'it' };
export const SUBJ_FROM_OBJ: Record<string, string> = { me:'I', us:'we', you:'you', them:'they', him:'he', her:'she', it:'it' };
export const PREPS = new Set(['in','at','on','by','with','to','from','for','since','into','onto','under','over','before','after','during','near','behind','between','through','towards','about','against','across','around','inside','outside']);
export const ADVS = new Set(['daily','today','tonight','tomorrow','yesterday','now','here','there','every','each','last','next','early','late','regularly','weekly','monthly','yearly','sometimes','usually','often','always','never','again','together','quickly','slowly','well','carefully','fast','hard','everyday']);
export const BADW = new Set(['am','is','are','was','were','not','will','shall','can','could','would','should','must','may','might','being','been',"don't","doesn't","didn't","isn't","aren't"]);
export const SKIPW = new Set(['and','&','the','a','an','of']);
export const PLURAL_IRR = new Set(['people','children','men','women','police','teeth','feet','mice']);
export const SING_S = new Set(['news','series','species']);

export const EXAMPLES = [
  'I eat a burger in KFC.',
  'She plays cricket in the park.',
  'We eat apples.',
  'He goes to school every day.',
  'They read a book.',
  'Ali writes a letter to the teacher.'
];

export const SUBJECTS: SubjectItem[] = [
  { k:'I', subj:'I', po:'auto' },
  { k:'We', subj:'We', po:'auto' },
  { k:'You', subj:'You', po:'auto' },
  { k:'They', subj:'They', po:'auto' },
  { k:'He', subj:'He', po:'auto' },
  { k:'She', subj:'She', po:'auto' },
  { k:'It', subj:'It', po:'auto' },
  { k:'Ali', subj:'Ali', po:'sg' },
  { k:'Adnan & Zafar', subj:'Adnan & Zafar', po:'pl' },
  { k:'The students', subj:'The students', po:'pl' }
];

export const ROLE_NAMES: [string, string][] = [
  ['sub', 'Subject'],
  ['aux', 'Helping verb'],
  ['not', 'not'],
  ['verb', 'Main verb'],
  ['obj', 'Object'],
  ['adv', 'Place / Time'],
  ['by', 'by + agent'],
  ['rep', 'Reporting clause']
];

export const FORM_LABEL: Record<string, [string, string]> = {
  pos: ['Positive', 'مثبت'],
  neg: ['Negative', 'منفی'],
  int: ['Question', 'سوالیہ'],
  negint: ['Neg + Question', 'منفی سوالیہ']
};
