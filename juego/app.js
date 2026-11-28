// Misión CD · MVP alfa: one focused mobile scene at a time.
// Existing src/i2-mvp-adapter.js owns the physical model; this file is UI only.
import {NODES} from '../src/engine.js';
import {I2_AREAS,I2_RECOVERIES} from '../src/i2-product-contract.js';
import {i2MvpPhysicalResult,I2_MVP_CASE} from '../src/i2-mvp-adapter.js';
import {newI2GameState,loadI2GameState,saveI2GameState} from '../src/i2-game-state.js';
import {i2SafeScorecard} from '../src/i2-result-boundary.js';
import {navigateI2GameState,i2FooterLabels} from '../src/i2-game-navigation.js';
import {openI2HelpDialog} from './help-dialog.js';
import {openI2NicoJourney} from './nico-journey-dialog.js';
import {renderI2CdScene} from './cd-isometric-scenes.js';
import {openI2CdAreaGuide} from './cd-area-guide-dialog.js';
import {renderI2MissionHub} from './mission-selector.js';
import {i2OperationalSituationCards} from '../src/i2-operational-situation-cards.js';
import {i2IncidentDecisionCheckpoint,i2ConfirmIncidentResponse,
 i2ConfirmNextIncidentResponse} from '../src/i2-incident-response.js';
import {i2DailyOperationsSnapshot} from '../src/i2-daily-operations.js';
import {i2DatedOrdersForObservedDay} from '../src/i2-dated-operational-orders.js';
import {i2ConfirmDay3ReceivingFollowup} from '../src/i2-day3-receiving-followup.js';
import {openI2Day3ReceivingDialog} from './day3-receiving-dialog.js';
import {i2Day3SupplyAvailability,i2Day3SupplyQuote,
 i2ConfirmDay3SupplyFollowup} from '../src/i2-day3-supply-followups.js';
import {openI2Day3SupplyDialog} from './day3-supply-dialog.js';
import {i2Day3SupplyImpactReading} from '../src/i2-day3-supply-impact.js';
import {I2_QUALITY_BRIDGE} from '../src/i2-quality-bridge.js';
import {I2_RECEIVING_SHIFT} from '../src/i2-receiving-shift.js';
import {I2_OPERATIONAL_EVENT_SEEDS,i2OperationalEventSealed,
 i2OperationalEventsForSeed} from '../src/operational-event-schedule.js';
import {i2ProgressView} from '../src/i2-game-progress.js';
import {i2GuideHint,readI2GuidePreference,saveI2GuidePreference} from '../src/i2-game-guide.js';
import {i2FirstMissionBriefing} from '../src/i2-first-mission-briefing.js';
import {I2_GOALS,I2_BUDGET_CHOICES,i2ReadObjectives,i2SaveObjectives,i2EvaluateObjectives} from '../src/i2-management-objectives.js';
import {I2_CHALLENGES,i2ChallengeForSeed} from '../src/i2-challenge-config.js';
import {i2DemandEventSealed,i2DemandEventObserved} from '../src/i2-demand-event.js';
import {i2ManagementDiagnosis} from '../src/i2-management-diagnosis.js';
import {i2EmptyRecoveryActions,i2NormalizeMultiRecovery} from '../src/i2-multi-recovery.js';
import {i2MultiLeverPreview} from '../src/i2-multilever-preview.js';
import {renderI2MultiLeverPanel} from './multi-lever-panel.js';
import {renderI2RecoveryAreaBoard} from './recovery-command-board.js';
import {i2ManagerResultBoard} from '../src/i2-manager-result-board.js';
import {renderI2ManagerResultBoard} from './manager-result-panel.js';
import {i2AreaPhysicalTimeline} from '../src/i2-area-physical-timeline.js';
import {renderI2AreaPhysicalTimeline} from './area-physical-timeline.js';
import {i2EconomicManagerReading} from '../src/i2-economic-manager.js';
import {renderI2EconomicManagerPanel} from './economic-manager-panel.js';
import {i2NicoEvidenceLearning} from '../src/i2-nico-evidence-learning.js';
import {i2ChallengeReplayMatrix} from '../src/i2-challenge-replay-matrix.js';
import {i2SixQuestionSummary} from '../src/i2-six-question-summary.js';
import {I2_PICKING_PILOT,i2IsPickingPilot,i2StartPickingPilot,
 i2LeavePickingPilot,i2PickingPilotReflection} from '../src/i2-guided-picking-pilot.js';
import {I2_QUALITY_GUIDED,i2IsQualityGuided,i2StartQualityGuided,
 i2LeaveQualityGuided,i2QualityGuidedReflection} from '../src/i2-quality-guided-mission.js';
import {renderI2NicoEvidenceLearning} from './nico-learning-panel.js';
import {i2ConfirmMultiRecovery,i2ClearMultiRecovery,i2ConfirmedMultiOutcome} from '../src/i2-recovery-confirmation.js';
import {I2_NICO_LEVELS,readI2NicoLevel,saveI2NicoLevel,
 i2NicoTutorial,i2NicoCoachTip} from '../src/i2-nico-tutorial.js';
import {I2_NICO_MANAGER_TOUR,i2NicoManagerGuide} from '../src/i2-nico-manager-learning.js';
import {I2_ADVANCED_FIELDS,i2ValidateAdvanced} from '../src/i2-advanced-settings.js';
import {I2_AREA_TABS,i2AreaPlanningIndicators} from '../src/i2-area-planning-indicators.js';
import {i2CommercialForecastLesson} from '../src/i2-commercial-forecast-lesson.js';
import {i2PlanningCoveragePreview} from '../src/i2-planning-coverage.js';
import {i2SupplierCommitmentPreview} from '../src/i2-supplier-purchasing.js';
import {i2ReceivingCapacityPreview} from '../src/i2-receiving-dock.js';
import {i2QualityReleasePreview} from '../src/i2-quality-release.js';
import {i2InventoryAccuracyPreview} from '../src/i2-inventory-physical.js';
import {i2WhySkuAndDays,i2PickingCapacityPreview} from '../src/i2-picking-bom.js';
import {i2TransportCapacityPreview} from '../src/i2-transport-dispatch.js';
import {I2_NICO_ASSETS_READY,i2NicoPoseAsset,i2NicoPortraitAsset} from '../src/i2-nico-art.js';
import {i2NicoMomentAsset} from '../src/i2-nico-expansion.js';
const root=document.querySelector('#gameScene');
const primary=document.querySelector('#gameNext');
const secondary=document.querySelector('#gameBack');
const progress=document.querySelector('#gameProgress');
const progressTrack=document.querySelector('#gameProgressTrack');
const chapter=document.querySelector('#gameChapter');
const mapOpen=document.querySelector('#gameMapOpen');
const stage=document.querySelector('#gameStage');
const reset=document.querySelector('#gameRestart');
const fail=document.querySelector('#gameError');
const money=new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0});
const num=new Intl.NumberFormat('es-CL');
const init=newI2GameState;
let state;
try{state=loadI2GameState(window.localStorage)}catch{state=init()}
let preview=null;
// I2-29: transient preview only; I2-30 owns confirmation and persistence.
let multiDraft=state.recoveryConfirmation?.actions??i2EmptyRecoveryActions();
let multiPreview=null;
let multiOpened=true;
let classicOpened=false; // UX-only preference: preserve edit context on rerender
let areaTab='decision'; // solo navegación visual; nunca persistir en campaña
let objectives=i2ReadObjectives(window.localStorage);
let showGuide=false;
try{showGuide=readI2GuidePreference(window.localStorage)}catch{}
let guideLevel=readI2NicoLevel(window.localStorage);

/** Separate versioned game storage. Never write V1 or the physical event ledger. */
function persist(){
 try{
  state=saveI2GameState(window.localStorage,state);
 }catch{
  fail.textContent='No se pudo guardar localmente. Puedes continuar, pero la partida puede perderse al recargar.';
 }
}
function node(tag,{className='',text='',attrs={}}={},children=[]){
 const e=document.createElement(tag);
 if(className)e.className=className;
 if(text!==undefined)e.textContent=text;
 for(const [name,value] of Object.entries(attrs))e.setAttribute(name,String(value));
 for(const child of children)e.append(child);
 return e;
}
const p=(text,className='')=>node('p',{text,className});
const heading=(text)=>node('h1',{text,attrs:{tabindex:'-1',id:'step-title'}});
const section=(className='',children=[])=>node('section',{className},children);
function button(label,handler,{selected=false,description=''}={}){
 const b=node('button',{className:'game-choice',attrs:{type:'button','aria-pressed':selected}},[
  node('strong',{text:label}),...(description?[p(description,'choice-note')]:[])
 ]);
 b.addEventListener('click',handler);
 if(selected)b.classList.add('chosen');
 return b;
}
function setActions({next='Continuar',onNext=null,back='',onBack=null}={}){
 primary.classList.remove('recovery-classic-footer');
 primary.textContent=next;primary.disabled=!onNext;primary.hidden=!onNext;
 primary.onclick=onNext;
 secondary.textContent=back;secondary.hidden=!onBack;secondary.onclick=onBack;
}
/** Only verified, user-supplied Nico art; recover gracefully from missing CDN files. */
function nicoImage(src,{className='',width=112,height=112,fallbackSrc='./nico.svg'}={}){
 const img=node('img',{className,attrs:{
  src,width:String(width),height:String(height),alt:'',loading:'lazy',decoding:'async'
 }});
 // Missing expansion art falls back to an existing PNG, then SVG.
 // No unpublished URLs are requested while the expansion flag is disabled.
 let fallback=fallbackSrc;
 img.addEventListener('error',()=>{
  const current=img.getAttribute('src');
  if(current===fallback)fallback='./nico.svg';
  if(current!==fallback){
   const target=fallback;
   fallback='./nico.svg';
   img.setAttribute('src',target);
  }
 });
 return img;
}
/** Art source PNGs are loaded only after hash-verified installation. */
function nicoScenePortrait(kind){
 if(!I2_NICO_ASSETS_READY)return null;
 const art=i2NicoPoseAsset(kind);
 return nicoImage(art.src,{className:'nico-scene-portrait'});
}
/** Contextual game moment; images are gated until all 24 files are uploaded. */
function nicoMomentPortrait(moment){
 if(!I2_NICO_ASSETS_READY)return null;
 const art=i2NicoMomentAsset(moment);
 return nicoImage(art.src,{className:'nico-scene-portrait',fallbackSrc:art.fallbackSrc});
}
/** Match visible Nico reactions to auditable goals, not button clicks. */
function nicoResultMoment(evaluation,recoveredOrders){
 const critical=[evaluation.service?.status,evaluation.expense?.status,
  evaluation.time?.status].includes('red');
 if(critical)return 'results-risk';
 if(evaluation.allGreen)return 'results-success';
 if(recoveredOrders>0)return 'results-improvement';
 return 'results-partial';
}
function guideElement(){
 const advice=i2NicoCoachTip(state,guideLevel);
 const wrapper=node('section',{className:'mentor-area',attrs:{id:'gameGuide'}});
 const toggle=node('button',{
  className:'mentor-toggle',
  text:showGuide?'Ocultar consejo de '+advice.name:'Ver consejo de '+advice.name,
  attrs:{type:'button','aria-expanded':String(showGuide),'aria-controls':'gameGuideText'}
 });
 const adviceText=section('mentor-response',[
  ...(showGuide?[nicoScenePortrait(advice.pose)]:[]),
  p(advice.text,'mentor-copy'),
  p('Por ejemplo: '+advice.example,'mentor-example'),
  p(advice.question,'mentor-question')
 ]);
 adviceText.id='gameGuideText';
 adviceText.hidden=!showGuide;
 toggle.addEventListener('click',()=>{
  showGuide=!showGuide;
  try{saveI2GuidePreference(window.localStorage,showGuide)}catch{
   fail.textContent='No fue posible guardar tu preferencia de guía; se mantendrá en esta visita.';
  }
  wrapper.replaceWith(guideElement());
  root.querySelector('.mentor-toggle')?.focus({preventScroll:true});
 });
 wrapper.append(toggle,adviceText);
 return wrapper;
}
function replace(children,{guide=true}={}){
 root.replaceChildren(...children);
 root.scrollTop=0;
 const title=root.querySelector('#step-title');
 if(title){
  if(guide)title.after(guideElement());
  title.focus({preventScroll:true});
 }
}
function saveAndRender(){persist();render();}
function gameTransition(action){
 try{
  state=navigateI2GameState(state,action);
  areaTab='decision';
  preview=null;
  if(action==='restart'){
   // Un nuevo intento vuelve a la recuperación gerencial recomendada.
   multiDraft=i2EmptyRecoveryActions();multiPreview=null;multiOpened=true;
   classicOpened=false;
  }
  saveAndRender();
 }catch(e){showError(e)}
}
/** Single canonical footer contract for all six scene states. */
function updateFooter({beforeAdvance=null}={}){
 const labels=i2FooterLabels(state);
 setActions({
  next:labels.primary,
  onNext:()=>{
   if(beforeAdvance){
    try{beforeAdvance()}catch(e){showError(e);return}
   }
   gameTransition(labels.action);
  },
  back:labels.secondary??'',
  onBack:labels.back?()=>gameTransition(labels.back):null
 });
}
function choiceList(area){
 const locked=state.confirmedAreas.includes(area.id);
 const current=area.choices.find(c=>c.optionId===state.choices[area.id]);
 const cards=area.choices.map((c,index)=>{
  const option=button(c.label,()=>{
   if(locked)return;
   // Mantener la posición y el foco: elegir otra tarjeta no significa
   // cambiar de etapa ni debe obligar a recorrer de nuevo la pantalla.
   const previousScroll=root.scrollTop;
   state.choices[area.id]=c.optionId;
   saveAndRender();
   const fresh=root.querySelectorAll('.game-choice')[index];
   fresh?.focus({preventScroll:true});
   root.scrollTop=previousScroll;
  },{selected:state.choices[area.id]===c.optionId,description:c.description});
  option.disabled=locked;
  return option;
 });
 const list=section('choice-list',[
  p((locked?'Decisión confirmada: ':'Propuesta actual: ')+
   (current?.label??'Sin alternativa')+
   (locked?'. Puedes consultarla, pero no editarla en esta partida.':
    '. Puedes cambiarla antes de pulsar el botón inferior de confirmación.'),
   'choice-commit-guide'),
  ...cards
 ]);
 return list;
}
function objectivesSummary(){
 return 'Meta de servicio '+I2_GOALS[objectives.goal].serviceTargetPercent+
 ' % · Límite extra '+money.format(objectives.incrementalBudgetCLP);
}
/** Selector de escenario: el signo de la demanda sigue oculto hasta Revelar. */
function challengeField(locked){
 const group=section('management-field');
 const select=node('select',{attrs:{id:'gameChallenge'}});
 for(const c of I2_CHALLENGES){
  const option=node('option',{text:c.level+' · '+c.label,attrs:{value:c.seed}});
  option.selected=c.seed===state.seed;
  select.append(option);
 }
 select.disabled=locked;
 select.addEventListener('change',()=>{
  if(state.confirmedAreas.length>0)return;
  try{
   // El escenario queda precomprometido antes de la primera confirmación.
   state.seed=i2ChallengeForSeed(select.value).seed;
   // Un cambio libre de semilla sale del reto guiado sin alterar el plan.
   if(i2IsQualityGuided(state))delete state.guidedScenario;
   persist();
   const label=root.querySelector('#gameChallengeLabel');
   if(label)label.textContent='Reto activo: '+i2ChallengeForSeed(state.seed).level;
  }catch(e){showError(e)}
 });
 group.append(node('label',{text:'Reto y dificultad',attrs:{for:'gameChallenge'}}),
  select,p('La demanda real queda fijada por este reto antes de decidir. Su resultado se oculta hasta revelar.','footnote'));
 return group;
}
function objectivesSettings(){
 const locked=state.confirmedAreas.length>0,details=node('details',{className:'management-settings'});
 details.append(node('summary',{text:'Ajustar metas gerenciales'}));
 function field(label,id,options,current,key,convert){
  const group=section('management-field'),select=node('select',{attrs:{id}});
  for(const option of options){
   const o=node('option',{text:option.label,attrs:{value:option.value}});
   o.selected=option.value===current;select.append(o);
  }
  select.disabled=locked;
  select.addEventListener('change',()=>{
   if(locked)return;
   try{
    objectives=i2SaveObjectives(window.localStorage,{...objectives,[key]:convert(select.value)});
    const t=root.querySelector('#managementTarget');if(t)t.textContent=objectivesSummary();
   }catch(e){showError(e)}
  });
  group.append(node('label',{text:label,attrs:{for:id}}),select);
  return group;
 }
 details.append(
  p('Estas metas evalúan resultados. No cambian pronóstico, compras ni demanda.','footnote'),
  field('Objetivo gerencial','gameGoal',Object.entries(I2_GOALS).map(([value,v])=>({value,label:v.label})),objectives.goal,'goal',String),
  field('Límite de gasto incremental modelado','gameBudget',I2_BUDGET_CHOICES.map(value=>({value,label:money.format(value)})),objectives.incrementalBudgetCLP,'incrementalBudgetCLP',Number),
  challengeField(locked),
  ...(locked?[p('La meta está cerrada al confirmar la primera decisión.','note')]:[])
 );
 return details;
}
/** I2-15: edición transaccional; los cambios no afectan al motor hasta Guardar. */
function advancedSettings(){
 const locked=state.confirmedAreas.length>0;
 const details=node('details',{className:'advanced-settings'});
 details.append(node('summary',{text:'Configuración avanzada · stock, capacidad y costo'}));
 const draft={...state.advanced,reservePercent:state.advanced.reservePercent??0};
 const opts=[
  {key:'plannedOrders',id:'advancedOrders',label:'Pedidos planificados de muestra',
   note:'Cambiar el tamaño de la muestra modifica la planificación y las compras originales.',
   values:I2_ADVANCED_FIELDS.plannedOrders.map(x=>({value:x,label:x+' pedidos'}))},
  {key:'pickingLimitSkuPerDay',id:'advancedPicking',label:'Tope de Picking (SKU por jornada)',
   note:'Limita físicamente las unidades que se preparan al día; no representa operarios. Cambiar este límite durante el reto guiado lo convierte en un escenario personalizado.',
   values:[{value:'base',label:'Según decisiones del CD'},
    {value:'10',label:'Estrés · 10 SKU / día'},
    {value:'40',label:'Restringido · 40 SKU / día'}]},
  {key:'stockProfile',id:'advancedStock',label:'Inventario físico inicial de los 3 SKU',
   note:'Perfil conjunto A/B/C, separado del stock agregado del simulador clásico.',
   values:[{value:'low',label:'Reducido · 75 %'},{value:'standard',label:'Base · 100 %'},
    {value:'high',label:'Alto · 125 %'}]},
  {key:'reservePercent',id:'advancedReserve',label:'Reserva física preubicada de A/B/C',
   note:'Antes de la sorpresa separas 25 % del stock inicial en RESERVA-CD. No aumenta inventario y queda inmovilizada hasta trasladarla.',
   values:[{value:0,label:'Sin reserva · 0 %'},{value:25,label:'Separar 25 % del stock existente'}]},
  {key:'extraCapacityDailyCostCLP',id:'advancedCost',label:'Tarifa diaria de refuerzo',
   note:'Costo CLP simulado por turno de refuerzo activado; no es costo total.',
   values:I2_ADVANCED_FIELDS.extraCapacityDailyCostCLP.map(x=>({value:x,label:money.format(x)}))}
 ];
 const fields=opts.map(spec=>{
  const group=section('management-field');
  const input=node('select',{attrs:{id:spec.id}});
  for(const choice of spec.values){
   const option=node('option',{text:choice.label,attrs:{value:choice.value}});
   option.selected=choice.value===draft[spec.key];input.append(option);
  }
  input.disabled=locked;
  input.addEventListener('change',()=>{
   draft[spec.key]=typeof draft[spec.key]==='number'?Number(input.value):input.value;
   message.textContent='Cambios sin guardar: pulsa Guardar para aplicarlos.';
  });
  group.append(node('label',{text:spec.label,attrs:{for:spec.id}}),input,
   p(spec.note,'footnote'));
  return group;
 });
 const message=p('Los cambios se aplican solo al guardar, antes de confirmar Comercial.','advanced-feedback');
 message.id='advancedFeedback';message.setAttribute('role','status');
 const actions=section('advanced-actions');
 const save=node('button',{text:'Guardar configuración',attrs:{type:'button',id:'advancedSave'}});
 const cancel=node('button',{text:'Cancelar cambios',attrs:{type:'button',id:'advancedCancel'}});
 save.disabled=locked;cancel.disabled=locked;
 save.addEventListener('click',()=>{
  if(state.confirmedAreas.length>0)return;
  try{
   const next=i2ValidateAdvanced(draft);
   state.advanced=next;
   // Un perfil personalizado deja de ser el preset conocido.
   if(i2IsQualityGuided(state)&&
      (next.stockProfile!=='low'||next.pickingLimitSkuPerDay!=='base'))
    delete state.guidedScenario;
   persist();
   const label=root.querySelector('#advancedSummary');
   if(label)label.textContent=advancedSummary();
   const plan=root.querySelector('#gamePlanOrders');
   if(plan)plan.textContent='Partimos con '+num.format(next.plannedOrders)+
    ' pedidos previstos en una muestra. La demanda real sigue oculta.';
   multiDraft=i2EmptyRecoveryActions();multiPreview=null;
   message.textContent='Configuración guardada. La nueva base se aplicará a esta misión.';
  }catch(e){message.textContent='Revisa los valores: '+e.message}
 });
 cancel.addEventListener('click',()=>{
  for(const spec of opts){
   draft[spec.key]=state.advanced[spec.key];
   const input=details.querySelector('#'+spec.id);
   input.value=String(draft[spec.key]);
  }
  message.textContent='Edición descartada. La partida no cambió.';
 });
 actions.append(save,cancel);
 details.append(p('Al guardar, cambias la base operativa de la misión; no la puntuación visual. No modifica V1.','footnote'),
  ...fields,message,actions,
  ...(locked?[p('Plan bloqueado: ya confirmaste al menos una decisión. Reinicia para cambiar los supuestos.','note')]:[]));
 return details;
}
function advancedSummary(){
 const c=state.advanced;
 return 'Base: '+num.format(c.plannedOrders)+' pedidos · Picking '+
 (c.pickingLimitSkuPerDay==='base'?'según áreas':c.pickingLimitSkuPerDay+' SKU/día')+
 ' · Stock '+({low:'75 %',standard:'100 %',high:'125 %'}[c.stockProfile])+
 ' · Refuerzo '+money.format(c.extraCapacityDailyCostCLP)+'/turno'+
 ' · Reserva inicial '+(c.reservePercent??0)+' %';
}
/** Presentación breve, independiente de revelar resultados y sin forzar consejos. */
/** Extra pedagógica opcional. Su lectura no toca las decisiones ni el motor. */
/** A dedicated tutorial window, not seven nested dropdowns on the game screen. */
function nicoManagerTutorial({duringGame=false}={}){
 const trigger=node('button',{
  className:'nico-manager-tutorial',
  text:duringGame?'Reabrir tutorial con Nico':'Conocer el juego con Nico · 7 pasos',
  attrs:{type:'button','aria-haspopup':'dialog'}
 });
 trigger.addEventListener('click',()=>{
  openI2NicoJourney({
   source:trigger,portraitSrc:i2NicoPortraitAsset().src,
   portraitForStep:part=>i2NicoMomentAsset('tour-'+part.id),
   level:guideLevel,
   onLevel:level=>{
    try{
     guideLevel=saveI2NicoLevel(window.localStorage,level);
     const current=root.querySelector('#gameGuide');
     if(current)current.replaceWith(guideElement());
    }catch(error){showError(error)}
   }
  });
 });
 return trigger;
}
function nicoManagerArea(areaId){
 const guide=i2NicoManagerGuide(areaId,guideLevel);
 const doc=node('details',{className:'nico-manager-area'});
 doc.append(node('summary',{text:'Entender '+guide.name+' con Nico · mirada de gerente'}),
  p('Te cuento cómo funciona esta parte del CD y en qué vale la pena fijarte.','note'));
 const sections=[
  ['¿Qué hace esta área?',guide.job],
  ['¿Qué decides tú como gerente?',guide.controls],
  ['¿Cómo sabes si está funcionando?',guide.metrics],
  ['¿Qué podría salir bien o mal?',guide.risks],
  ['Un ejemplo para imaginarlo',guide.example],
  ['Piensa antes de decidir',guide.question],
  ['Para tu nivel',guide.lens]
 ];
 doc.append(...sections.map(([title,body])=>section('nico-manager-topic',[
  node('strong',{text:title}),p(body)
 ])));
 const options=NODES.find(area=>area.id===areaId)?.choices??[];
 doc.append(section('nico-manager-topic',[
  node('strong',{text:'Qué significa cada alternativa'}),
  p('Te cuento qué cambia en el modelo; ninguna opción garantiza un resultado por sí sola.','note'),
  ...options.map(choice=>section('nico-manager-option',[
   node('strong',{text:choice.label+
    (state.choices[areaId]===choice.id?' · tu elección':'')}),
   p(choice.note??'Su efecto depende también de las otras áreas y del tiempo.')
  ]))
 ]),p(guide.boundary,'footnote'));
 return doc;
}
function nicoWelcome(){
 const card=section('nico-welcome',[
  section('nico-welcome-head',[
   section('nico-avatar',[
    node('span',{className:'nico-avatar-fallback',text:'NC',attrs:{'aria-hidden':'true'}}),
    nicoImage(i2NicoPortraitAsset().src,{width:88,height:100})
   ]),
   section('nico-intro-text',[
    node('strong',{text:'Soy Nico, tu mentor de CD'}),
    p('Yo te enseño cómo funciona la operación. Tú eliges qué hacer y revisamos juntos lo que sucede.','nico-intro-line')
   ])
  ]),
  nicoManagerTutorial(),
  p('Puedes comenzar directamente y abrir el tutorial cuando quieras.','footnote')
 ]);
 return card;
}
/** An explicitly selectable operational exercise, not just a renamed demand shock. */
/**
 * I2-35.5c (piloto): la semilla de incidente se selecciona una sola vez
 * antes del primer compromiso. El tipo y el día permanecen ocultos.
 * No simula una intervención durante la jornada: eso requiere el siguiente corte.
 */
function operationalIncidentCard(){
 const active=!!state.eventSeed,locked=state.confirmedAreas.length>0;
 const btn=node('button',{className:'i2-operational-drill-button',
  attrs:{type:'button',id:'gameOperationalDrill'},
  text:locked?'Cambiar reto (requiere reiniciar plan)':active?'Desactivar sorpresa operacional':'Activar misión con incidente sorpresa'});
 btn.disabled=false;
 btn.addEventListener('click',()=>{
  if(locked){root.querySelector('.i2-mission-hub-trigger')?.click();return;}
  try{
   if(active){delete state.eventSeed}
   else{
    // Random assignment is independent of demand seed, choices or score.
    // Persist immediately so reloading never redraws a different incident.
    if(i2IsQualityGuided(state))state=i2LeaveQualityGuided(state);
    const sample=new Uint32Array(1);
    window.crypto.getRandomValues(sample);
    state.eventSeed=I2_OPERATIONAL_EVENT_SEEDS[sample[0]%I2_OPERATIONAL_EVENT_SEEDS.length];
    if(i2IsPickingPilot(state))state=i2LeavePickingPilot(state);
   }
   persist();render();
  }catch(e){showError(e)}
 });
 return section('i2-operational-drill-card',[
  node('strong',{text:'Reto opcional · Incidente operacional desconocido'}),
  p(active?'Incidente sellado y fijado para esta partida. Tipo y jornada se descubrirán al revelar.':
   'Además de la demanda, la operación puede sufrir una interrupción física de muelle o Calidad. Se escogerá un caso reproducible de forma independiente.','note'),
  p('En esta misión reaccionarás al primer incidente cuando aparezca: podrás no actuar, comprar de urgencia para una fecha posterior o movilizar una reserva ya existente. Los siguientes incidentes aparecen cuando llega su jornada; el resultado final permanece oculto hasta el día 12.','footnote'),
  ...(locked?[p('La misión está confirmada y ya no puedes cambiar su incidente.','footnote')]:[]),
  btn
 ]);
}
function pickingPilotStartCard(){
 const active=i2IsPickingPilot(state);
 const locked=state.confirmedAreas.length>0;
 const control=node('button',{className:'i2-picking-pilot-button',attrs:{type:'button'},
  text:locked?'Cambiar reto (requiere reiniciar plan)':active?'Volver al reto inicial':'Activar reto de diagnóstico'});
 control.disabled=!locked&&(!!state.eventSeed||i2IsQualityGuided(state));
 control.addEventListener('click',()=>{
  if(locked){root.querySelector('.i2-mission-hub-trigger')?.click();return;}
  try{
   if(state.eventSeed||i2IsQualityGuided(state))return;
   state=active?i2LeavePickingPilot(state):i2StartPickingPilot(state);
   persist();render();
  }catch(error){showError(error)}
 });
 return section('i2-picking-pilot-card',[
  node('strong',{text:I2_PICKING_PILOT.title}),
  p(active?'Reto de Picking activo: tope físico conocido de 10 unidades SKU por jornada.':
   'Opcional: dirige un CD cuyo Picking solo puede procesar 10 unidades de producto por jornada. La demanda observada sigue oculta.','note'),
  p('Tu reto: decidir dónde conviene actuar y cuándo aceptar un límite en vez de gastar sin beneficio. Las metas generales son orientativas; puede no ser físicamente posible alcanzarlas.','footnote'),
  ...(locked?[p('Ya confirmaste una decisión. Para cambiar de reto, reinicia la campaña.','footnote')]:[]),
  control
 ]);
}

/**
 * Segunda misión física guiada: no suplanta el shock ni promete mejoras.
 * El botón se presenta como decisión de diagnóstico, no como desplegable largo.
 */
function qualityGuidedStartCard(){
 const active=i2IsQualityGuided(state);
 const locked=state.confirmedAreas.length>0;
 const control=node('button',{className:'i2-quality-guided-button',
  attrs:{type:'button',id:'gameQualityGuided'},
  text:locked?'Cambiar reto (requiere reiniciar plan)':active?'Volver a la misión inicial':'Activar reto de Calidad'});
 control.disabled=!locked&&(!!state.eventSeed||i2IsPickingPilot(state));
 control.addEventListener('click',()=>{
  if(locked){root.querySelector('.i2-mission-hub-trigger')?.click();return;}
  try{
   if(state.eventSeed||i2IsPickingPilot(state))return;
   state=active?i2LeaveQualityGuided(state):i2StartQualityGuided(state);
   persist();render();
  }catch(error){showError(error)}
 });
 return section('i2-quality-guided-card',[
  node('strong',{text:I2_QUALITY_GUIDED.title}),
  p(active?'Reto activo: comenzaste con stock reducido de los tres SKU.':
   'Opcional: comienza con 75 % del inventario normal y decide cómo gestionar Calidad sin conocer todavía la demanda real.','note'),
  p('Aprendizaje: reducir unidades retenidas no garantiza que salgan más pedidos. Nico comparará tu política con otra usando exactamente la misma demanda y las mismas compras originales.','footnote'),
  ...(locked?[p('La planificación está confirmada. Reinicia para cambiar de reto.','footnote')]:[]),
  control
 ]);
}

/** Explicación bajo demanda y sin modificar estado, compras o resultado. */
function qualityGuidedDebriefPanel(){
 const panel=section('i2-quality-guided-debrief',[
  node('strong',{text:'Nico · ¿Liberar más inventario mejora el servicio?'}),
  p('Compara dos políticas de Calidad sobre tu plan original. No altera lo que decidiste.','note')
 ]);
 const control=node('button',{className:'i2-quality-guided-button',
  attrs:{type:'button',id:'gameQualityAnalyze','aria-expanded':'false'},
  text:'Ver comparación de Calidad'});
 control.addEventListener('click',()=>{
  try{
   const evidence=i2QualityGuidedReflection(state);
   panel.append(section('i2-quality-guided-findings',[
    p('Tu política: '+I2_AREAS.find(a=>a.id==='quality').choices.find(c=>
      c.optionId===evidence.chosenQuality)?.label+
     ' · política comparada: '+I2_AREAS.find(a=>a.id==='quality').choices.find(c=>
      c.optionId===evidence.alternativeQuality)?.label,'note'),
    section('metrics-grid',[
     section('metric-card',[
      node('span',{text:'Tu plan · retenidos'}),
      node('strong',{text:num.format(evidence.chosenHeldSku)+' unidades SKU'})
     ]),
     section('metric-card',[
      node('span',{text:'Otra política · retenidos'}),
      node('strong',{text:num.format(evidence.alternativeHeldSku)+' unidades SKU'})
     ]),
     section('metric-card',[
      node('span',{text:'Tu plan · expedidos'}),
      node('strong',{text:num.format(evidence.chosenShipped)+' pedidos'})
     ]),
     section('metric-card',[
      node('span',{text:'Otra política · expedidos'}),
      node('strong',{text:num.format(evidence.alternativeShipped)+' pedidos'})
     ])
    ]),
    p(evidence.finding,'note'),
    p('Pregunta gerencial: '+evidence.question,'note'),
    p(evidence.boundary,'footnote')
   ]));
   control.setAttribute('aria-expanded','true');
   control.textContent='Comparación mostrada';
   control.disabled=true;
  }catch(error){
   console.error('I2-35.2 reflexión Calidad:',error);
   panel.append(p('No fue posible verificar los resultados físicos.','note'));
  }
 });
 panel.append(control);
 return panel;
}

/** Optional retrospective explanation; only computes after the user requests it. */
function pickingPilotDebriefPanel(){
 if(!i2IsPickingPilot(state))return null;
 const panel=node('details',{className:'i2-picking-pilot-debrief'},[
  node('summary',{text:'Nico: ¿cuánto limitó Picking esta misión?'})
 ]);
 let loaded=false;
 panel.addEventListener('toggle',()=>{
  if(!panel.open||loaded)return;
  loaded=true;
  try{
   const evidence=i2PickingPilotReflection(state);
   panel.append(section('i2-picking-pilot-findings',[
    p(evidence.knownCondition,'note'),
    section('metrics-grid',[
     section('metric-card',[
      node('span',{text:'Con límite de Picking'}),
      node('strong',{text:num.format(evidence.restrictedDispatched)+' pedidos expedidos'})
     ]),
     section('metric-card',[
      node('span',{text:'Sin ese límite físico'}),
      node('strong',{text:num.format(evidence.unrestrictedDispatched)+' pedidos expedidos'})
     ])
    ]),
    p(evidence.finding,'note'),
    p('Pregunta gerencial: '+evidence.question,'note'),
    p(evidence.boundary,'footnote')
   ]));
  }catch(error){
   console.error('I2-35.2 reflexión Picking:',error);
   panel.append(p('No fue posible verificar la comparación física.','note'));
  }
 });
 return panel;
}
/**
 * I2-37.1: concise, visibly prioritized management close.
 * Its six answers are read-only evidence, never another simulation.
 */
function nicoSixQuestionPanel(score,evaluation){
 const summary=i2SixQuestionSummary(score,evaluation);
 return section('i2-six-question-summary',[
  node('strong',{text:summary.title}),
  p(summary.verdict,'i2-six-verdict'),
  p(summary.scope,'footnote'),
  ...summary.rows.map(row=>section('i2-six-answer',[
   node('strong',{text:row.question}),
   p(row.answer,'note')
  ])),
  p(summary.boundary,'footnote')
 ]);
}
function chooseI2Mission(mode){
 // Cambiar reto siempre crea una campaña nueva; el modal exige confirmación
 // cuando ya existen decisiones comprometidas. No se falsifican resultados.
 try{
  let candidate=init();
  if(mode==='picking')candidate=i2StartPickingPilot(candidate);
  else if(mode==='quality')candidate=i2StartQualityGuided(candidate);
  else if(mode==='incident'){
   const sample=new Uint32Array(1);
   window.crypto.getRandomValues(sample);
   candidate={...candidate,eventSeed:
    I2_OPERATIONAL_EVENT_SEEDS[sample[0]%I2_OPERATIONAL_EVENT_SEEDS.length]};
  }else if(mode!=='initial')throw new Error('Modo de reto no reconocido');
  state=candidate;
  preview=null;multiDraft=i2EmptyRecoveryActions();
  multiPreview=null;multiOpened=true;classicOpened=false;areaTab='decision';
  persist();render();
 }catch(error){showError(error)}
}
function currentI2MissionMode(){
 if(state.eventSeed)return 'incident';
 if(i2IsPickingPilot(state))return 'picking';
 if(i2IsQualityGuided(state))return 'quality';
 return 'initial';
}
function intro(){
 const brief=i2FirstMissionBriefing(state);
 stage.textContent=i2IsQualityGuided(state)?'Reto guiado · Calidad':
  i2IsPickingPilot(state)?'Reto guiado · Picking':'Misión 01 · Tu primer turno';
 replace([
  p(((i2IsPickingPilot(state)||i2IsQualityGuided(state))?'RETO GUIADO · ':'MISIÓN 01 · ')+brief.role,'eyebrow'),
  heading(brief.title),
  p(brief.meaning,'intro-meaning'),
  p(brief.objective,'lead'),
  renderI2MissionHub({
   active:currentI2MissionMode(),
   locked:state.confirmedAreas.length>0,
   onSelect:chooseI2Mission
  }),
  section('intro-facts',brief.quickFacts.map(fact=>
   section('intro-fact',[
    node('strong',{text:fact.value}),
    node('span',{text:fact.label})
   ])
  )),
  ...(brief.continuing?[
   p('PARTIDA EN CURSO','intro-resume-title'),
   p(brief.resumeLabel+'. Puedes continuar sin perder lo que ya decidiste.','intro-resume')
  ]:[]),
  pickingPilotStartCard(),
  qualityGuidedStartCard(),
  operationalIncidentCard(),
  nicoWelcome(),
  p('Primero planificarás las ocho áreas. Después verás qué cambió y podrás combinar intervenciones para responder.','note'),
  node('p',{className:'note',text:'Partimos con '+num.format(brief.plannedOrders)+' pedidos previstos en una muestra. La demanda real sigue oculta.',attrs:{id:'gamePlanOrders'}}),
  node('p',{className:'management-target',text:objectivesSummary(),attrs:{id:'managementTarget'}}),
  node('p',{className:'footnote',text:'Reto activo: '+i2ChallengeForSeed(state.seed).level,attrs:{id:'gameChallengeLabel'}}),
  objectivesSettings(),
  node('p',{className:'footnote',text:advancedSummary(),attrs:{id:'advancedSummary'}}),
  advancedSettings(),
  p(brief.warning,'footnote')
 ]);
 updateFooter();
}
/**
 * I2-18: solo planificación. El lector no conoce la semilla de demanda,
 * el libro de eventos ni el resultado físico (I2-18 contrato separado).
 */
function commercialForecastTeaching(){
 const lesson=i2CommercialForecastLesson(state);
 const chain=node('details',{className:'commercial-flow'},[
  node('summary',{text:'Cómo afecta Compras y al resto del CD'}),
  ...lesson.chain.map((step,i)=>p((i+1)+'. '+step,'commercial-flow-step')),
  p('Lead time nominal del catálogo SKU: '+lesson.leadTimes.map(x=>
   x.id+' '+x.nominalDays+' días').join(' · ')+'. Fecha efectiva sujeta a proveedor y proceso.','footnote')
 ]);
 return section('commercial-forecast-teaching',[
  node('strong',{text:lesson.main}),
  p(lesson.secondary,'commercial-forecast-sub'),
  p(lesson.whatIf,'note'),
  chain,
  p(lesson.warning,'footnote'),
  p('Fuente: '+lesson.source,'footnote')
 ]);
}
/** Planificación con compras proyectadas ANTES del shock (no PO emitida). */
function planningCoverageTeaching(){
 const model=i2PlanningCoveragePreview(state);
 const manifest=node('details',{className:'planning-sku-detail'},[
  node('summary',{text:'Revisar desglose de la compra por SKU'}),
  ...model.rows.map(row=>section('planning-sku-row',[
   node('strong',{text:'SKU '+row.skuId+' · '+num.format(row.plannedPurchaseSkuUnits)+' unidades'}),
   p('Inicio: '+num.format(row.openingSkuUnits)+' SKU · Necesidad calculada: '+
    num.format(row.policyNeedSkuUnits)+' SKU','footnote'),
   p('Compromiso proyectado: '+money.format(row.commitmentCLP)+
    ' · lead time nominal '+row.nominalLeadDays+' días','footnote')
  ]))
 ]);
 return section('planning-coverage-teaching',[
  node('strong',{text:'Cobertura '+model.coveragePercent+' % del faltante SKU'}),
  p('Pronóstico confirmado por Comercial: '+num.format(model.forecastOrders)+' pedidos de muestra.','note'),
  section('planning-coverage-numbers',[
   section('planning-coverage-number',[
    node('span',{text:'Compra original proyectada'}),
    node('strong',{text:num.format(model.totalCommittedSkuUnits)+' SKU'})
   ]),
   section('planning-coverage-number',[
    node('span',{text:'Compromiso valorizado'}),
    node('strong',{text:money.format(model.totalCommittedValueCLP)})
   ])
  ]),
  p(model.teaching,'note'),
  manifest,
  p(model.boundary,'footnote'),
  p('Fuente: '+model.source,'footnote')
 ]);
}
/** Compras: el proveedor puede cumplir sin que Recepción ingrese ni Calidad libere. */
function supplierPurchasingTeaching(){
 const model=i2SupplierCommitmentPreview(state);
 const detail=node('details',{className:'supplier-sku-detail'},[
  node('summary',{text:'Ver compromiso y abastecimiento por SKU'}),
  ...model.rows.map(row=>section('supplier-sku-row',[
   node('strong',{text:'SKU '+row.skuId}),
   p('Orden proyectada: '+num.format(row.orderedSkuUnits)+
    ' · cumplidas por proveedor (modelo): '+num.format(row.modeledSupplierFulfilledSkuUnits)),
   p('Faltante proveedor: '+num.format(row.modeledSupplierShortfallSkuUnits)+
    ' · plazo base '+row.standardLeadDays+' días','footnote')
  ]))
 ]);
 return section('supplier-purchasing-teaching',[
  node('strong',{text:'Proveedor: '+model.supplierFillPercent+' % de cumplimiento supuesto'}),
  p('Tasa efectiva aplicada a SKU tras redondear las unidades de V1: '+model.effectiveSkuFillPercent.toFixed(2).replace('.',',')+' %.','footnote'),
  section('supplier-purchasing-metrics',[
   section('supplier-metric',[node('span',{text:'Unidades comprometidas'}),
    node('strong',{text:num.format(model.originalCommittedSkuUnits)})]),
   section('supplier-metric',[node('span',{text:'Cumpliría el proveedor'}),
    node('strong',{text:num.format(model.modeledSupplierFulfilledSkuUnits)})]),
   section('supplier-metric',[node('span',{text:'No cumpliría'}),
    node('strong',{text:num.format(model.modeledSupplierShortfallSkuUnits)})])
  ]),
  p(model.lesson,'note'),
  detail,
  p(model.boundary,'footnote')
 ]);
}
function receivingDockTeaching(){
 const m=i2ReceivingCapacityPreview(state);
 return section('receiving-capacity-teaching',[
  node('strong',{text:'Recepción · cuánto podemos registrar por día'}),
  section('receiving-capacity-numbers',[
   section('receiving-capacity-number',[
    node('span',{text:'Capacidad seleccionada'}),
    node('strong',{text:num.format(m.modeledDailySkuCapacity)+' SKU/día'})]),
   section('receiving-capacity-number',[
    node('span',{text:'Cambio frente al turno normal'}),
    node('strong',{text:(m.dailyDelta>0?'+':'')+num.format(m.dailyDelta)+' SKU/día'})])
  ]),
  p(m.queueRule,'note'),
  node('details',{className:'receiving-queue-explanation'},[
   node('summary',{text:'¿Qué se acumula si no alcanzamos a recibir?'}),
   p('Los lotes que llegaron esperan en el muelle, en el orden de llegada (FIFO). No pasan a inventario hasta registrarlos físicamente.'),
   p(m.example,'note'),
   p('Al día siguiente seguimos con lo pendiente. Después de Recepción, Calidad aún debe liberar los productos.')
  ]),
  p(m.boundary,'footnote')
 ]);
}
/** Solo opciones de Calidad elegidas, sin simular resultados futuros. */
function qualityTeaching(){
 const m=i2QualityReleasePreview(state);
 return section('quality-release-teaching',[
  node('strong',{text:'Calidad · revisión y liberación de productos'}),
  section('quality-release-numbers',[
   section('quality-release-number',[
    node('span',{text:'Liberación prevista por jornada'}),
    node('strong',{text:m.selectedReleasePercent+' %'})]),
   section('quality-release-number',[
    node('span',{text:'Diferencia frente a turno normal'}),
    node('strong',{text:(m.differencePoints>0?'+':'')+m.differencePoints+' pp'})])
  ]),
  p('Nico te cuenta: recibir una caja no basta para preparar el pedido. Primero debemos terminar su revisión.','note'),
  node('details',{className:'quality-explanation'},[
   node('summary',{text:'¿Qué pasa si un lote sigue en revisión?'}),
   p(m.definition),
   p(m.example,'note'),
   p(m.note,'note')
  ]),
  p(m.boundary,'footnote')
 ]);
}
/** I2-23 · La exactitud elegida limita la promesa; no hace desaparecer stock. */
function inventoryTeaching(){
 const model=i2InventoryAccuracyPreview(state);
 return section('inventory-accuracy-teaching',[
  node('strong',{text:'Inventario · ¿cuánto stock podemos encontrar?'}),
  section('inventory-metric-grid',[
   section('inventory-metric',[node('span',{text:'Stock verificable supuesto'}),
    node('strong',{text:model.accuracyPercent+' %'})]),
   section('inventory-metric',[node('span',{text:'Frente al control normal'}),
    node('strong',{text:(model.differencePoints>0?'+':'')+model.differencePoints+' pp'})])
  ]),
  p(model.interpretation,'note'),
  node('details',{className:'inventory-explanation'},[
   node('summary',{text:'¿Por qué existe stock que aún no podemos prometer?'}),
   p(model.example),
   p('RESERVA-CD es stock físico ubicado aparte. Solo un traslado al área de preparación lo pone en PICK-FACE; mover una caja no crea otra.','note')
  ]),
  p(model.boundary,'footnote')
 ]);
}
/** Physical picking capacity in SKU per day, not orders or worker productivity. */
function pickingTeaching(){
 const model=i2PickingCapacityPreview(state),sku=i2WhySkuAndDays();
 return section('picking-capacity-teaching',[
  node('strong',{text:'Picking · completar cada pedido antes de enviarlo'}),
  section('picking-metric-grid',[
   section('picking-metric',[
    node('span',{text:'Capacidad nominal del turno'}),
    node('strong',{text:num.format(model.nominalSkuUnitsPerDay)+' SKU/día'})]),
   section('picking-metric',[
    node('span',{text:'Cambio frente al turno normal'}),
    node('strong',{text:(model.deltaSkuUnitsPerDay>0?'+':'')+
     num.format(model.deltaSkuUnitsPerDay)+' SKU/día'})])
  ]),
  p(model.note,'note'),
  node('details',{className:'picking-bom-details'},[
   node('summary',{text:'¿Por qué simulamos tres SKU y doce días?'}),
   p(sku.story),
   ...sku.templates.map(row=>p(row.title+': '+row.formula+
      ' · '+row.unitsPerOrder+' unidades por pedido.','note')),
   p(sku.timing),p(sku.consumer,'note'),p(sku.label,'footnote')
  ]),
  p(model.boundaries,'footnote')
 ]);
}
/** Enseña la capacidad conocida, nunca la demanda futura. */
function transportTeaching(){
 const t=i2TransportCapacityPreview(state);
 return section('picking-capacity-teaching transport-capacity-teaching',[
  node('strong',{text:'Transporte · salida del CD'}),
  section('picking-metric-grid',[
   section('picking-metric',[
    node('span',{text:'Capacidad prevista'}),
    node('strong',{text:num.format(t.nominalDispatchSkuUnitsPerDay)+' SKU/día'})
   ]),
   section('picking-metric',[
    node('span',{text:'Frente a rutas habituales'}),
    node('strong',{text:(t.deltaDispatchSkuUnitsPerDay>0?'+':'')+
     num.format(t.deltaDispatchSkuUnitsPerDay)+' SKU/día'})
   ])
  ]),
  p(t.example,'note'),p(t.context,'note'),p(t.caution,'footnote')
 ]);
}
function areaScene(){
 const area=I2_AREAS[state.index],original=NODES[state.index];
 stage.textContent='Planificación · Área '+(state.index+1)+' de 8';
 progress.style.width=(100*(state.index+1)/10)+'%';
 const helpButton=(label,title,paragraphs)=>{
  const button=node('button',{
   className:'learn-more help-trigger',
   text:label,
   attrs:{type:'button','aria-haspopup':'dialog'}
  });
  button.addEventListener('click',()=>openI2HelpDialog({title,paragraphs},button));
  return button;
 };
 const lesson=helpButton('¿Qué significa esta área y su KPI?',
  original.title+' · Qué mide',[
   original.desc,
   'KPI a observar: '+original.kpi+'.',
   'Antes de revelar la demanda no mostramos resultados físicos futuros.'
  ]);
 const consequence=helpButton('¿Qué podría cambiar con mi decisión?',
  original.title+' · Impacto posible',[
   'Tu elección modifica los parámetros canónicos del simulador y puede afectar otras áreas.',
   'No garantiza que se expidan más pedidos.',
   'El efecto físico real solo se calcula y presenta después de revelar la demanda.'
  ]);
 // Esta lectura es solo de opciones de V1. El motor SKU no se ejecuta aquí.
 const model=i2AreaPlanningIndicators(state);
 const compare=section('area-assumption-summary',[
  section('area-metric-pair',model.metrics.map(metric=>section('area-assumption-metric',[
   node('span',{text:metric.label}),node('strong',{text:metric.formatted})
  ]))),
  section('area-reference-row',[
   node('span',{className:'area-reference-light '+model.traffic.kind,
    text:model.traffic.label}),
   p('Referencia: '+model.threshold.formatted+' · '+model.threshold.definition)
  ]),
  p('Posible consecuencia: '+model.consequence,'note'),
  p('Fuente: '+model.threshold.source,'footnote'),
  ...model.boundaries.map(line=>p(line,'footnote'))
 ]);
 const coaching=i2NicoCoachTip(state,guideLevel);
 const decision=section('area-tab-panel',[
  section('nico-decision-coach',[
   ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('mentor-'+original.id)]:[]),
   section('nico-decision-words',[
    node('strong',{text:'Nico te acompaña · '+original.title}),
    p(coaching.text,'note'),
    p(coaching.question,'footnote'),
    helpButton('Ver un ejemplo con Nico',original.title+' · ejemplo de decisión',[
     coaching.example,'Pregunta para decidir: '+coaching.question,
     'Es una orientación del plan, no una predicción del evento de demanda.'
    ])
   ])
  ]),
  p('Selecciona una alternativa','option-heading'),
  choiceList(area),
  // Feedback inmediato: muestra supuestos previstos, no demanda observada.
  section('i2-live-plan-preview',[
   node('strong',{text:'Vista previa de tu planificación'}),
   section('i2-live-plan-pairs',model.metrics.slice(0,2).map(metric=>
    section('i2-live-plan-metric',[
     node('span',{text:metric.label}),
     node('strong',{text:metric.formatted})
    ])
   )),
   p(model.consequence,'note'),
   p('Son hipótesis conocidas al planificar. El resultado físico real se descubre después.','footnote')
  ]),
  ...(area.id==='transport'?[p('Una ruta adicional solo ayuda si ya hay pedidos completos. Preparado, expedido y entregado son estados distintos.','commercial-brief')]:[]),
  ...(area.id==='picking'?[p('Picking necesita todos los SKU del pedido completo; reforzar operarios no repara faltantes ni asegura salida del CD.','commercial-brief')]:[]),
  ...(area.id==='picking'&&i2IsPickingPilot(state)?[
   section('i2-picking-pilot-card',[
    node('strong',{text:'Condición conocida del reto'}),
    p('El tope físico es 10 unidades SKU por jornada; no es un límite de pedidos ni productividad por persona-hora. Reforzar la dotación nominal puede no superar este tope.','note')
   ])
  ]:[]),
  ...(area.id==='inventory'?[p('Una caja puede existir físicamente y aun así no estar localizada o lista para Picking. Conciliar mejora lo que podemos prometer, no inventa unidades.','commercial-brief')]:[]),
  ...(area.id==='quality'?[p('Calidad revisa los productos que ya entraron al CD. Una unidad retenida está esperando revisión: no significa que esté dañada o perdida.','commercial-brief')]:[]),
  ...(area.id==='quality'&&i2IsQualityGuided(state)?[
   p('Reto guiado: el stock inicial es reducido. Evalúa si la liberación de Calidad se transforma en pedidos expedidos o si otra etapa sigue limitando. Las cifras reales se verán al cierre.','note')
  ]:[]),
  ...(area.id==='receiving'?[p('Aquí importa cuánto podemos registrar cada jornada. Las unidades que lleguen y no alcancemos a procesar seguirán en el muelle, no en stock.','commercial-brief')]:[]),
  ...(area.id==='purchasing'?[p('La entrega del proveedor es una hipótesis; solo Recepción registra unidades físicas. Mira Indicadores para separar compromiso, cumplimiento y plazo.','commercial-brief')]:[]),
  ...(area.id==='planning'?[p('La cobertura elegida modifica la compra SKU planificada, no el stock disponible hoy. Revisa Indicadores para evaluar unidades y compromiso.','commercial-brief')]:[]),
  ...(area.id==='commercial'?[p('El forecast es una hipótesis de compra, no una venta garantizada. Mira Indicadores para ver la equivalencia de tu muestra.','commercial-brief')]:[]),
  lesson,consequence
 ]);
 const indicators=section('area-tab-panel',[
  p('Entradas previstas, no resultados','option-heading'),compare,
  ...(area.id==='commercial'?[commercialForecastTeaching()]:[]),
  ...(area.id==='planning'?[planningCoverageTeaching()]:[]),
  ...(area.id==='purchasing'?[supplierPurchasingTeaching()]:[]),
  ...(area.id==='receiving'?[receivingDockTeaching()]:[]),
  ...(area.id==='quality'?[qualityTeaching()]:[]),
  ...(area.id==='inventory'?[inventoryTeaching()]:[]),
  ...(area.id==='picking'?[pickingTeaching()]:[]),
  ...(area.id==='transport'?[transportTeaching()]:[])
 ]);
 const nico=section('area-tab-panel',[
  p('Nico · coordinador ficticio del CD','option-heading'),
  p('¿Lo vemos juntos? Te cuento qué puede pasar con esta decisión y te dejo una pregunta para pensar.','note'),
  guideElement(),
  nicoManagerArea(area.id),
  nicoManagerTutorial({duringGame:true}),
  p('Si mis consejos no te sirven, puedes dejarlos ocultos y continuar.','footnote')
 ]);
 const content=[decision,indicators,nico];
 const tabList=node('div',{className:'area-tab-list',attrs:{
  role:'tablist','aria-label':'Vistas para decidir en '+original.title
 }});
 const tabs=I2_AREA_TABS.map((item,i)=>{
  const el=node('button',{className:'area-tab',text:item.label,attrs:{
   type:'button',role:'tab',id:'area-tab-'+item.id,
   'aria-controls':'area-panel-'+item.id,
   'aria-selected':String(item.id===areaTab),
   tabindex:item.id===areaTab?'0':'-1'
  }});
  content[i].id='area-panel-'+item.id;
  content[i].setAttribute('role','tabpanel');
  content[i].setAttribute('aria-labelledby','area-tab-'+item.id);
  content[i].setAttribute('tabindex','0');
  content[i].hidden=item.id!==areaTab;
  tabList.append(el);
  return el;
 });
 function activate(i,{focus=false}={}){
  if(i<0||i>=tabs.length)return;
  areaTab=I2_AREA_TABS[i].id;
  tabs.forEach((tab,j)=>{
   tab.setAttribute('aria-selected',String(i===j));
   tab.tabIndex=i===j?0:-1;
   content[j].hidden=i!==j;
  });
  // Solo se desplaza el contenedor interno, nunca la página ni el footer.
  root.scrollTop=0;
  if(focus)tabs[i].focus({preventScroll:true});
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>activate(i));
  tab.addEventListener('keydown',event=>{
   const next=event.key==='ArrowRight'?(i+1)%tabs.length
    :event.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length
    :event.key==='Home'?0:event.key==='End'?tabs.length-1:-1;
   if(next<0)return;
   event.preventDefault();activate(next,{focus:true});
  });
 });
 const shell=section('area-tabs-shell',[tabList,...content]);
 // Gesto opcional: ignorar controles, scroll vertical y bordes reservados al SO.
 // Siempre existe la alternativa explícita de pestañas clicables y teclado.
 let origin=null;
 shell.addEventListener('touchstart',event=>{
  origin=null;
  if(event.touches.length!==1)return;
  const touch=event.touches[0];
  if(touch.clientX<26||touch.clientX>innerWidth-26)return;
  if(event.target.closest('button,a,input,select,textarea,summary,[role="tab"]'))return;
  origin={x:touch.clientX,y:touch.clientY};
 },{passive:true});
 shell.addEventListener('touchend',event=>{
  if(!origin||event.changedTouches.length!==1)return;
  const dx=event.changedTouches[0].clientX-origin.x;
  const dy=event.changedTouches[0].clientY-origin.y;
  origin=null;
  if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.5)return;
  const current=I2_AREA_TABS.findIndex(item=>item.id===areaTab);
  activate(current+(dx<0?1:-1));
 },{passive:true});
 shell.addEventListener('touchcancel',()=>{origin=null},{passive:true});
 replace([
  p('DECISIÓN '+(state.index+1)+' DE 8','eyebrow'),
  heading(original.icon+' '+original.title),
  p(area.question,'lead'),
  node('button',{className:'i2-area-explore',
   text:'🗺️ Conocer el área · mapa isométrico y guía de Nico',
   attrs:{type:'button','aria-haspopup':'dialog'}}),
  shell
 ],{guide:false});
 const explore=root.querySelector('.i2-area-explore');
 explore.addEventListener('click',()=>openI2CdAreaGuide(area.id,{
  source:explore,level:guideLevel
 }));
 updateFooter();
}
function revealScene(){
 // Lectura pública: no contiene datos reales, signo ni porcentaje de sorpresa.
 const sealed=i2DemandEventSealed(state);
 stage.textContent='Diagnóstico · Sorpresa';progress.style.width='84%';
 replace([
  p('EL PLAN QUEDÓ CERRADO','eyebrow'),
  heading('Algo cambió mientras el CD se preparaba.'),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('pre-reveal')]:[]),
  p('Tus decisiones comerciales, compras y capacidades ya están definidas. La demanda observada podría ser diferente del pronóstico.','lead'),
  section('guide-box i2-sealed-demand',[
   node('strong',{text:sealed.headline}),
   p('Reto '+sealed.missionLabel+' · '+sealed.level+'.','note'),
   p('Base conocida: '+num.format(sealed.plannedOrders)+' pedidos previstos de muestra.'),
   p(sealed.why,'note'),p(sealed.limitation,'footnote')
  ]),
  section('guide-box',[
   node('strong',{text:'Mensaje del equipo'}),
   p('Gerencia, llegó el momento de comparar la planificación con lo que realmente ocurrió. Las órdenes de compra iniciales no pueden reescribirse retroactivamente.')
  ]),
  ...(state.eventSeed?[p(i2OperationalEventSealed(state.eventSeed).description,'note')]:[]),
  p('La sorpresa se revela solo cuando tú lo decides.','note')
 ]);
 updateFooter();
}
function resultFor(option){
 return i2MvpPhysicalResult({
  choices:state.choices,option:option??state.recovery,
  urgentArrivalDay:state.arrivalDay,purchaseCoveragePercent:state.coverage,
  seed:state.seed,advanced:state.advanced,
  operationalEvents:state.eventSeed?i2OperationalEventsForSeed(state.eventSeed):[]
 });
}
function labeledSelect(label,values,current,onChange){
 const id='select-'+label.replace(/[^a-z]/gi,'').toLowerCase();
 const wrap=section('select-group');
 const lab=node('label',{text:label,attrs:{for:id}});
 const select=node('select',{attrs:{id}});
 for(const value of values)select.append(node('option',{text:String(value),attrs:{value,selected:value===current?'selected':'false'}}));
 // Do not leave bogus selected="false" attributes (presence means selected).
 for(const option of select.options)option.selected=Number(option.value)===current;
 select.addEventListener('change',()=>onChange(Number(select.value)));
 wrap.append(lab,select);return wrap;
}
/**
 * Diagnóstico consultable: las dos cifras principales siguen visibles arriba.
 * Las evidencias y preguntas de Nico NO cambian la corrida física original.
 */
function managementDiagnosisPanel(model){
 const panel=node('details',{className:'management-diagnosis'});
 const sku=i2WhySkuAndDays();
 panel.append(
  node('summary',{text:'Diagnóstico de Nico · ¿dónde se detienen los pedidos?'}),
  renderI2CdScene('monitoring',{variant:'monitor',showQuestion:true}),
  p(model.coach.observation,'note'),
  p('Esto es una lectura del plan original, sin recuperación; ninguna señal prueba por sí sola qué intervención funcionará.','footnote'),
  section('diagnosis-metric-grid',[
   ...[
    ['Servicio original',model.kpis.dispatchServicePercent===null?'Sin denominador':
     model.kpis.dispatchServicePercent.toFixed(1).replace('.',',')+' %'],
    ['Error del pronóstico',(model.kpis.forecastVarianceOrders>0?'+':'')+
     num.format(model.kpis.forecastVarianceOrders)+' pedidos'],
    ['Pendientes al cierre',num.format(model.kpis.pendingOrders)+' pedidos'],
    ['Compra comprometida',money.format(model.economics.originalPurchaseCommitmentCLP)]
   ].map(([label,value])=>section('diagnosis-metric',[
    node('span',{text:label}),node('strong',{text:value})
   ]))
  ]),
  p('Servicio original = '+num.format(model.kpis.dispatchedOrders)+' expedidos / '+
   num.format(model.kpis.actualOrders)+' observados. Pronóstico comercial = '+
   num.format(model.kpis.forecastOrders)+' pedidos, que puede diferir del plan base.','note'),
  p(model.riskSummary,'note'),
  node('details',{className:'diagnosis-evidence'},[
   node('summary',{text:'Ver evidencias físicas en seis áreas'}),
   ...model.evidence.map(item=>section('diagnosis-evidence-row',[
    node('strong',{text:item.title+' · '+num.format(item.value)+' '+item.unit}),
    p(item.observed,'note'),
    ...(item.peak===undefined?[]:[p('Pico observado: '+num.format(item.peak)+' SKU.','note')]),
    p('Interpretación: '+item.guidance,'footnote'),
    p('Fuente: '+item.source,'footnote')
   ]))
  ]),
  node('details',{className:'diagnosis-hypotheses'},[
   node('summary',{text:'Nico: preguntas para investigar, no causas confirmadas'}),
   p(model.coach.analysis,'note'),
   ...model.hypotheses.map((question,i)=>p((i+1)+'. '+question,'note')),
   p(model.coach.consumer,'footnote')
  ]),
  p('Economía: '+model.economics.boundary,'footnote'),
  p(model.boundary,'footnote'),
  node('details',{className:'diagnosis-sku-explainer'},[
   node('summary',{text:'¿Por qué tres SKU y doce días?'}),
   p(sku.story,'note'),p(sku.timing,'note')
  ]),
  nicoManagerTutorial({duringGame:true})
 );
 return panel;
}
/** Post-reveal comparison only: do not disclose the surprise in planning. */
function operationalIncidentOutcomePanel(){
 if(!state.eventSeed||!state.reveal)return null;
 const events=i2OperationalEventsForSeed(state.eventSeed);
 const observed=resultFor('wait');
 const without=i2MvpPhysicalResult({
  choices:state.choices,option:'wait',
  urgentArrivalDay:state.arrivalDay,purchaseCoveragePercent:state.coverage,
  seed:state.seed,advanced:state.advanced,operationalEvents:[]
 });
 if(JSON.stringify(observed.originalPurchaseOrders)!==
    JSON.stringify(without.originalPurchaseOrders)||
   observed.actualOrders!==without.actualOrders)
  throw Error('I2-35.5c: el incidente alteró demanda o compras comprometidas');
 const delta=observed.shippedOrders-without.shippedOrders;
 const stageName={'receiving-stop':'Recepción · muelle detenido',
  'quality-stop':'Calidad · liberación detenida'};
 return section('i2-incident-outcome',[
  node('strong',{text:'¡Novedad operacional! · Eventos del periodo'}),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('incident-observed')]:[]),
  p('Nico: estas interrupciones sucedieron durante la operación aunque el plan ya estaba comprometido. En cada una se conservan los SKU; pueden quedar esperando.','note'),
  ...events.map(event=>section('i2-incident-event',[
   node('strong',{text:'Día '+event.startDay+' · '+stageName[event.kind]}),
   p('Duración: '+event.durationDays+' jornada(s). La etapa no procesó unidades mientras estuvo detenida.','note')
  ])),
  p('Plan sin estos incidentes: '+num.format(without.shippedOrders)+
   ' pedidos expedidos. Con incidentes: '+num.format(observed.shippedOrders)+
   '. Diferencia: '+(delta>0?'+':'')+num.format(delta)+' pedidos.','note'),
  p(delta===0?'El total de pedidos no cambió. Puede existir holgura o un cuello diferente: no inventes un perjuicio que el motor no calculó.':
   'La diferencia corresponde a este contrafactual con la misma demanda, decisiones y compras iniciales. No presupone costos no medidos.','footnote'),
  p('En el modo de incidente se confirma una intervención después de la primera alerta: las nuevas compras y traslados empiezan como mínimo la jornada siguiente. El laboratorio clásico separado sigue siendo una comparación retrospectiva.','footnote')
 ]);
}
/**
 * I2-35.5c2: solo hechos de la jornada del primer incidente son visibles.
 * Confirmar una respuesta ejecuta UNA simulación física desde el mismo
 * escenario, con efecto futuro fechado; no hay preview de resultado final.
 */
/**
 * I2-35.5c3a · Segundo punto causal: el snapshot incluye la primera orden
 * ya ejecutada, pero NUNCA incluye incidentes posteriores ni el cierre final.
 */
/** Reloj de operaciones: sólo las observaciones del día actual, sin spoilers. */
function incidentDailyScene(){
 let model,committed,impact;
 try{
  model=i2DailyOperationsSnapshot(state);
  committed=i2DatedOrdersForObservedDay(state);
  impact=i2Day3SupplyImpactReading(state);
 }catch(e){showError(e);return}
 const closing=model.day===model.horizonDays;
 // Una orden nueva real solo después de observar el día 3.
 const canApproveDockFollowup=model.day===3&&!state.receivingResponse&&
  state.incidentStep!==2&&
  i2OperationalEventsForSeed(state.eventSeed)[0]?.kind==='receiving-stop';
 const supplyAvailable=i2Day3SupplyAvailability(state);
 const hasSupplyOptions=supplyAvailable.buy||supplyAvailable.reserve;
 stage.textContent='Diario del CD · Jornada '+model.day;
 // The journey bar must not move backwards when transitioning between
 // the two incident checkpoints and their day-by-day observations.
 const first=i2OperationalEventsForSeed(state.eventSeed)[0].startDay;
 const base=state.incidentStep===1?93:state.incidentStep===2?94:92;
 const start=state.incidentStep===2
  ?i2OperationalEventsForSeed(state.eventSeed)[1].startDay+1:first+1;
 const progressValue=state.incidentStep===1?base:
  base+Math.floor((99-base)*(model.day-start)/Math.max(1,model.horizonDays-start));
 progress.style.width=Math.min(99,Math.max(base,progressValue))+'%';
 // Radar con diferencias estrictamente observadas entre ayer y hoy.
 // Las tendencias no son una predicción ni una evaluación causal.
 const makeTrend=(label,current,change,unit)=>{
  const previous=current-change;
  const symbol=change>0?'↑':change<0?'↓':'=';
  const delta=(change>0?'+':'')+num.format(change);
  return section('i2-daily-trend',[
   node('span',{text:label}),
   node('strong',{text:num.format(current)+' '+unit}),
   node('p',{className:'i2-daily-trend-change',
    text:symbol+' '+delta+' '+unit+' desde ayer ('+
     num.format(previous)+' '+unit+')'})
  ]);
 };
 const radar=section('i2-daily-radar',[
  node('strong',{text:'RADAR DE JORNADA · HOY VS. AYER'}),
  p('Datos del flujo físico ya observado. Subir o bajar una cola no identifica por sí solo la causa.','footnote'),
  section('i2-daily-trend-grid',[
   makeTrend('Expedidos hoy',model.newlyShippedOrders,
    model.newlyShippedOrders-model.yesterdayShippedOrders,'pedidos'),
   makeTrend('Pedidos pendientes',model.pendingOrders,
    model.changePendingOrders,'pedidos'),
   makeTrend('Cola de Recepción',model.waitingDockSkuUnits,
    model.changeDockQueueSkuUnits,'SKU'),
   makeTrend('Retenidos en Calidad',model.waitingQualitySkuUnits,
    model.changeQualityQueueSkuUnits,'SKU')
  ])
 ]);
 replace([
  p('OPERACIÓN EN MARCHA · DIARIO GERENCIAL','eyebrow'),
  heading('Jornada '+model.day+' de '+model.horizonDays),
  observedDemandPanel({compact:true}),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait(
   model.qualityBridgeCostCLP?'daily-quality-bridge':
    model.activeIncidents.length?'daily-interruption':'daily-normal'
  )]:[]),
  p(model.activeIncidents.length
   ?'Nico: hoy hay una etapa detenida. Observa los pendientes; los SKU retenidos no son mercancía perdida.'
   :'Nico: hoy procesamos el plan y las órdenes ya confirmadas. Mira los despachos y las colas que quedan.','lead'),
  radar,
  ...(impact?[section('i2-observed-order-impact',[
   node('strong',{text:'NICO · ¿QUÉ CAMBIARON TUS ÓRDENES DEL DÍA 3?'}),
   p('Comparación contra la misma operación, pero SIN las nuevas órdenes de Compras/Inventario emitidas en el día 3. Se mantiene todo lo demás.','note'),
   section('i2-impact-grid',[
    ...[
     ['Pedidos expedidos acumulados',impact.shippedToDate,impact.shippedWithoutToDate,'pedidos'],
     ['Pendientes al cierre de hoy',impact.pendingOrders,impact.pendingWithout,'pedidos'],
     ['Cola de Recepción',impact.waitingReceivingSkuUnits,impact.waitingReceivingWithoutSkuUnits,'SKU'],
     ['Gasto adicional comprometido',impact.additionalCommittedCLP,0,'CLP']
    ].map(([label,actual,previous,unit])=>section('i2-impact-metric',[
     node('span',{text:label}),
     node('strong',{text:unit==='CLP'?money.format(actual):num.format(actual)+' '+unit}),
     p(unit==='CLP'?'vs. sin estas órdenes: '+money.format(previous):
      'sin nuevas órdenes: '+num.format(previous)+' '+unit,'footnote')
    ]))
   ]),
   p(impact.additionalShippedToDate>0
    ?'Nico: con estas órdenes salieron '+num.format(impact.additionalShippedToDate)+
      ' pedidos adicionales del CD hasta hoy. Verifica si el costo justifica la mejora.'
    :impact.additionalShippedToDate===0
     ?'Nico: hasta hoy estas órdenes NO han aumentado las salidas acumuladas del CD. Una compra o un movimiento no garantiza despachos.'
     :'Nico: hasta hoy la combinación genera menos despachos que el escenario sin esas órdenes. Revisa la secuencia de cuellos de botella.','i2-impact-coach'),
   p('Movido desde reserva desde el día 4: '+num.format(impact.movedReserveSkuUnitsToDate)+
    ' SKU · llegadas urgentes al muelle: '+num.format(impact.urgentSkuUnitsArrivedAtDockToDate)+
    ' SKU. No equivalen a pedidos entregados.','footnote'),
   p(impact.note,'footnote')
  ])]:[]),
  section('i2-ops-command-log',[
   node('strong',{text:'ÓRDENES GERENCIALES · HISTORIAL CONFIRMADO'}),
   p(committed.committedCount
    ?committed.committedCount+' intervención(es) autorizada(s): '+
     committed.objectiveToday+' con fecha objetivo hoy y '+
     committed.waitingForDate+' programada(s) para jornadas siguientes.'
    :'Aún no has autorizado órdenes adicionales. Mantener la operación sin gastar también es una decisión.','note'),
   ...committed.orders.map(order=>section('i2-ops-command-item',[
    node('strong',{text:order.icon+' '+order.title}),
    p('Emitida día '+order.issuedDay+' · fecha objetivo día '+
     order.effectiveDay+' · '+order.statusLabel,'i2-ops-command-status'),
    p(order.detail,'note'),
    ...(order.extraCostCLP===null?[]:[
     p('Costo extraordinario fijo comprometido: '+money.format(order.extraCostCLP)+
      '. Es un supuesto educativo.','footnote')
    ])
   ])),
   p(committed.note,'footnote')
  ]),
  section('metrics-grid i2-daily-metrics',[
   ...[
    ['Expedidos hoy',model.newlyShippedOrders+' pedidos'],
    ['Expedidos acumulados',model.shippedOrdersToDate+' pedidos'],
    ['Pedidos pendientes',model.pendingOrders+' pedidos'],
    ['En cola de Recepción',model.waitingDockSkuUnits+' SKU'],
    ['Retenidos en Calidad',model.waitingQualitySkuUnits+' SKU'],
    ['Recibidos hoy',model.receivedSkuUnits+' SKU'],
    ['Preparados hoy (Picking)',model.pickedOrdersToday+' pedidos'],
    ['Preparados pendientes de salida',model.stagedOrdersAtClose+' pedidos'],
    ['Pendientes sin preparar',model.unpickedPendingOrders+' pedidos'],
    ...(state.receivingResponse?[['Cupos extra usados en Recepción',
     model.receivingShiftUsedSkuUnits+' SKU']]:[]),
    ...(state.operationalResponse?[['Liberados por línea alternativa',
     model.qualityBridgeReleasedSkuUnits+' SKU']]:[])
   ].map(([label,value])=>section('metric-card',[
    node('span',{text:label}),node('strong',{text:String(value)})
   ]))
  ]),
  p('Nico: un pedido preparado no es un pedido expedido. Si quedan pedidos preparados sin salida, revisa Transporte. Si quedan sin preparar, revisa stock liberado y Picking antes de contratar capacidad. Las colas por sí solas no prueban el cuello de botella.','footnote'),
  ...(model.receivingShiftCostCLP?[section('i2-quality-bridge-reading',[
   node('strong',{text:'Turno extraordinario de Recepción · jornada contratada'}),
   p('Capacidad adicional usada: '+num.format(model.receivingShiftUsedSkuUnits)+
    ' de '+I2_RECEIVING_SHIFT.extraCapacitySkuUnits+
    ' SKU · costo: '+money.format(model.receivingShiftCostCLP)+'.','note'),
   p('No reabre la interrupción anterior ni garantiza más pedidos: Calidad, Picking y Transporte pueden limitar el resultado.','footnote')
  ])]:[]),
  ...(model.qualityBridgeCostCLP?[section('i2-quality-bridge-reading',[
   node('strong',{text:'Línea alternativa de Calidad · jornada contratada'}),
   p('Liberados: '+num.format(model.qualityBridgeReleasedSkuUnits)+
    ' SKU · costo: '+money.format(model.qualityBridgeCostCLP)+'.','note'),
   p('La línea principal continúa detenida; es una hipótesis didáctica, no un precio real.','footnote')
  ])]:[]),
  ...(model.activeIncidents.length?[
   section('i2-daily-incidents',[
    node('strong',{text:'Incidentes activos de hoy'}),
    ...model.activeIncidents.map(x=>p(x.description,'note'))
   ])
  ]:[]),
  section('i2-recovery-mentor-message',[
   node('strong',{text:'Nico · La mirada del gerente'}),
   p('¿Qué cola crece y cuál se libera? Una espera no significa automáticamente que debas contratar más recursos.','note'),
   p(closing?'Terminó el horizonte de doce jornadas. Ahora puedes analizar el resultado completo.':
    'Aún no conoces las jornadas siguientes ni el resultado final. Avanza para observar el próximo día.','footnote')
  ]),
  ...(hasSupplyOptions?[
   section('i2-daily-supply-board',[
    node('strong',{text:'DECISIONES DISPONIBLES · ABASTECIMIENTO'}),
    p('Primero revisa las colas y el faltante real. Puedes autorizar compra urgente y traslado de reserva como órdenes independientes; ambas surten efecto desde el día 4. No cambian lo que ya ocurrió.','note'),
    ...(supplyAvailable.buy?[
     node('button',{className:'i2-day3-supply-trigger',text:'🛒 Evaluar compra urgente · llegada día 4',
      attrs:{type:'button','data-kind':'buy','aria-haspopup':'dialog'}})
    ]:[]),
    ...(supplyAvailable.reserve?[
     node('button',{className:'i2-day3-supply-trigger',text:'📦 Evaluar traslado de reserva · día 4',
      attrs:{type:'button','data-kind':'reserve','aria-haspopup':'dialog'}})
    ]:[]),
    p('La compra se valora por SKU y recargo modelado. El traslado mueve exclusivamente stock existente. Cada acción se confirma por separado.','footnote')
   ])
  ]:[]),
  ...(canApproveDockFollowup?[
   section('i2-daily-followup-action',[
    node('strong',{text:'DECISIÓN DISPONIBLE · RECEPCIÓN'}),
    p('En el día 3 puedes autorizar un turno extra para el día 4: +80 cupos SKU, costo fijo $55.000. Primero mira la cola de muelle. No cambia el día 2 ni lo ejecutado hoy.','note'),
    node('button',{className:'i2-daily-followup-trigger',
     text:'Evaluar turno extra de Recepción para día 4',
     attrs:{type:'button','aria-haspopup':'dialog'}})
   ])
  ]:[]),
  section('i2-daily-action-status',[
   node('strong',{text:canApproveDockFollowup||hasSupplyOptions?
    'Jornada con decisiones nuevas · revisa las órdenes disponibles':
    'Jornada de seguimiento · sin nueva orden disponible'}),
   p('Hoy observas cómo se ejecuta el plan y las órdenes ya autorizadas. Este modelo permite algunas órdenes futuras después de observar incidentes, como el refuerzo de Recepción desde el día 3. Las ocho políticas iniciales no se pueden reescribir.','note'),
   node('button',{className:'i2-daily-explain-button',
    text:'¿Por qué no puedo cambiar otras áreas hoy?',
    attrs:{type:'button','aria-haspopup':'dialog'}})
  ]),
  p(model.note,'footnote')
 ]);
 const lateAction=root.querySelector('.i2-daily-followup-trigger');
 if(lateAction)lateAction.addEventListener('click',()=>{
  openI2Day3ReceivingDialog({source:lateAction,onCommit:()=>{
   state=i2ConfirmDay3ReceivingFollowup(state);
   saveAndRender();
  }});
 });
 // Explorar la oferta no altera la partida. Confirmar sí emite el comando.
 root.querySelectorAll('.i2-day3-supply-trigger').forEach(button=>{
  button.addEventListener('click',()=>{
   try{
    const kind=button.dataset.kind;
    const quote=i2Day3SupplyQuote(state,kind);
    openI2Day3SupplyDialog({source:button,kind,quote,onCommit:()=>{
     state=i2ConfirmDay3SupplyFollowup(state,kind);
     saveAndRender();
    }});
   }catch(error){showError(error)}
  });
 });
 const why=root.querySelector('.i2-daily-explain-button');
 why.addEventListener('click',()=>openI2HelpDialog({
  title:'Qué puedes decidir y qué está bloqueado',
  paragraphs:[
   'El plan de ocho áreas se confirmó antes de conocer la demanda. No puedes cambiarlo para aprovechar información futura.',
   'No todas las jornadas incluyen incidentes. Tras la parada del muelle, el día 3 puedes evaluar compras urgentes, trasladar reserva existente y contratar un turno de Recepción para el día 4, según los recursos disponibles. En otras jornadas o áreas no siempre existen nuevas órdenes físicas.',
   // La ayuda breve admite como máximo cinco párrafos. Agrupar las
   // ocho decisiones en dos bloques mantiene la información y evita
   // un diálogo que no abre por exceder el contrato de accesibilidad.
   'Áreas 1–4: '+I2_AREAS.slice(0,4).map(area=>
    area.title+': '+(area.choices.find(c=>c.optionId===state.choices[area.id])?.label??'Sin política')).join(' · '),
   'Áreas 5–8: '+I2_AREAS.slice(4).map(area=>
    area.title+': '+(area.choices.find(c=>c.optionId===state.choices[area.id])?.label??'Sin política')).join(' · '),
   'Pendiente de ampliación: acciones diarias por las ocho áreas con impacto real en unidades, capacidad, costos y fechas. Aún no existen ocho nuevas órdenes por jornada.'
  ]
 },why));
 setActions({
  next:closing?'Ver cierre de la campaña →':'Avanzar a jornada '+(model.day+1)+' →',
  onNext:()=>gameTransition(closing?'finish':'advance-incident-day'),
  back:'',onBack:null
 });
}
function incidentSecondResponseScene(){
 let checkpoint;
 try{checkpoint=i2IncidentDecisionCheckpoint(state,{index:1})}
 catch(e){showError(e);return}
 stage.textContent='Jornada '+checkpoint.decisionDay+' · Segundo incidente';
 progress.style.width='94%';
 const old=state.recoveryConfirmation.actions;
 const oldOrder=[
  old.urgentPurchase.enabled?'Compra urgente comprometida para día '+old.urgentPurchase.arrivalDay:null,
  old.reserveTransfer.enabled?'Reserva movilizada para día '+old.reserveTransfer.releaseDay:null
 ].filter(Boolean);
 const options=[
  ['hold','Mantener decisiones · sin nuevo gasto',
   'No emites órdenes adicionales. La operación sigue con lo ya comprometido.'],
  ['quality-bridge','Activar línea alternativa de Calidad · día '+
   I2_QUALITY_BRIDGE.day,
   'Hasta '+I2_QUALITY_BRIDGE.capacitySkuUnits+
   ' SKU liberados por una línea certificada adicional durante el cierre de Calidad. Cuesta '+
   money.format(I2_QUALITY_BRIDGE.shiftCostCLP)+
   ' por jornada contratada, aunque haya cupos ociosos. No elimina el incidente.'],
  ...(checkpoint.canBuyUrgent?[['urgent-next',
   'Nueva compra urgente · llegada día '+checkpoint.nextDay,
   'Compra unidades faltantes y paga el recargo didáctico. No elimina el bloqueo de Calidad ni salta Recepción.']]:[]),
  ...(checkpoint.reserveAvailable?[['reserve-next',
   'Mover reserva disponible · día '+checkpoint.nextDay,
   'Traslada stock existente que estaba separado antes de la misión.']]:[]),
  ...(checkpoint.canBuyUrgent&&checkpoint.reserveAvailable?[['urgent-and-reserve',
   'Compra urgente + reserva · día '+checkpoint.nextDay,
   'Combina recursos aún no comprometidos, sin duplicar stock físico.']]:[])
 ];
 replace([
  p('LA OPERACIÓN CONTINÚA · SEGUNDO INCIDENTE OBSERVADO','eyebrow'),
  heading('Día '+checkpoint.decisionDay+' · Nuevo problema en el CD'),
  observedDemandPanel({compact:true}),
  renderI2CdScene('quality',{variant:'compact'}),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('incident-quality-decision')]:[]),
  p(checkpoint.description,'lead'),
  p('La primera decisión sigue vigente y ya afectó las jornadas anteriores. No puedes retirarla ni cambiar su fecha.','note'),
  section('i2-incident-first-commitment',[
   node('strong',{text:'Primera orden que permanece comprometida'}),
   ...(oldOrder.length?oldOrder.map(x=>p(x,'note')):[p('Primera decisión: no intervenir.','note')])
  ]),
  section('metrics-grid i2-incident-checkpoint',[
   ...[
    ['En cola de muelle',checkpoint.waitingDockSkuUnits+' SKU'],
    ['Retenidos en Calidad',checkpoint.waitingQualitySkuUnits+' SKU'],
    ['Pedidos expedidos hasta hoy',checkpoint.shippedOrdersToDate],
    ['Pedidos todavía pendientes',checkpoint.pendingOrdersAtDay]
   ].map(([label,value])=>section('metric-card',[
    node('span',{text:label}),node('strong',{text:String(value)})
   ]))
  ]),
  section('i2-recovery-mentor-message',[
   node('strong',{text:'Nico · Una decisión nueva, sin borrar la anterior'}),
   p('¿Se están acumulando unidades porque falta mercadería o porque una etapa está parada? Más compras no necesariamente aumentan los pedidos expedidos.','note'),
   p('Tus nuevas órdenes empiezan como mínimo el día '+checkpoint.nextDay+'. El cierre día 12 aún está oculto. La línea alternativa tiene capacidad y costo limitados.','footnote')
  ]),
  section('i2-incident-choices',[
   node('strong',{text:'¿Qué decides a partir de este segundo incidente?'}),
   ...options.map(([kind,label,description])=>section('i2-incident-choice',[
    button(label,()=>{
     try{
      state=i2ConfirmNextIncidentResponse(state,kind);
      multiDraft=state.recoveryConfirmation.actions;
      const second=i2OperationalEventsForSeed(state.eventSeed)[1];
      state={...state,incidentViewDay:second.startDay+1};
      persist();render();
     }catch(e){showError(e)}
    }),
    p(description,'footnote')
   ]))
  ]),
  p('Si no hay compras o reservas disponibles, evita contratar recursos innecesarios: la línea alternativa de Calidad tiene capacidad limitada y un costo fijo por turno.','footnote'),
  p(checkpoint.boundary,'footnote')
 ]);
 setActions({
  next:'',onNext:null,back:'',onBack:null
 });
}
function incidentResponseScene(){
 if(state.incidentViewDay!==undefined)return incidentDailyScene();
 if(state.incidentStep===1)return incidentSecondResponseScene();
 if(state.incidentStep===2){
  replace([heading('Operación cerrada'),
   p('Ambas decisiones gerenciales están confirmadas y no pueden modificarse retroactivamente.','note')]);
  setActions({next:'Volver a resultados →',onNext:()=>gameTransition('finish')});
  return;
 }
 if(!state.reveal){state.phase='reveal';render();return}
 let checkpoint;
 try{checkpoint=i2IncidentDecisionCheckpoint(state)}catch(e){showError(e);return}
 const confirmed=Boolean(state.recoveryConfirmation);
 stage.textContent='Jornada '+checkpoint.decisionDay+' · Incidente';
 progress.style.width='92%';
 const actions=[
  ['wait','No intervenir','Observar la operación y no contratar recursos adicionales.'],
  ...(checkpoint.incidentKind==='receiving-stop'?[[
   'dock-shift','Contratar turno extra de Recepción · día '+I2_RECEIVING_SHIFT.day,
   'Agregar hasta '+I2_RECEIVING_SHIFT.extraCapacitySkuUnits+
   ' cupos SKU a la capacidad normal el día siguiente. Costo didáctico fijo de '+
   money.format(I2_RECEIVING_SHIFT.shiftCostCLP)+
   '. Si no hay cola adicional, se paga igual; no reabre el muelle del día 2.'
  ]]:[]),
  ['urgent-fast','Compra urgente · llega día '+checkpoint.nextDay,
   'Compras SKU faltantes con recargo; no se salta Recepción ni Calidad.'],
  ['urgent-conservative','Compra urgente · llega día '+checkpoint.conservativeDay,
   'Compra tardía con igual recargo; puede quedar fuera del plazo útil.'],
  ...(checkpoint.reserveAvailable?[['reserve-next',
   'Trasladar reserva · día '+checkpoint.nextDay,
   'Mover al área de preparación stock que ya estaba dentro del CD.'],
   ['buy-and-reserve','Compra urgente + reserva · desde día '+checkpoint.nextDay,
   'Combinar compra y traslado sin duplicar SKU ni el compromiso original.']]:[])
 ];
 replace([
  p('OPERACIÓN EN MARCHA · PRIMER INCIDENTE OBSERVADO','eyebrow'),
  heading('Día '+checkpoint.decisionDay+' · Necesitamos tu decisión'),
  observedDemandPanel(),
  renderI2CdScene(checkpoint.incidentKind==='receiving-stop'?'receiving':'quality',
   {variant:'compact'}),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('incident-decision')]:[]),
  p(checkpoint.description,'lead'),
  section('metrics-grid i2-incident-checkpoint',[
   ...[
    ['En cola de muelle',checkpoint.waitingDockSkuUnits+' SKU'],
    ['Retenidos en Calidad',checkpoint.waitingQualitySkuUnits+' SKU'],
    ['Pedidos expedidos hasta hoy',checkpoint.shippedOrdersToDate],
    ['Pedidos aún pendientes',checkpoint.pendingOrdersAtDay]
   ].map(([label,value])=>section('metric-card',[
    node('span',{text:label}),node('strong',{text:String(value)})
   ]))
  ]),
  section('i2-recovery-mentor-message',[
   node('strong',{text:'Nico · Decide con lo que sabes hoy'}),
   p('Una interrupción no significa automáticamente que debas comprar más. Primero mira dónde se acumulan las unidades; después considera si una acción llegará a tiempo.','note'),
   p('No conoces el resultado del día 12 ni los eventos que podrían ocurrir después. No cambiarás compras ni decisiones ya ejecutadas.','footnote')
  ]),
  ...(confirmed?[
   section('i2-incident-confirmed',[
    node('strong',{text:'Respuesta guardada'}),
    p('Tu decisión ya fue confirmada. Puedes continuar al cierre o descartarla para elegir otra estrategia bajo las mismas condiciones.','note'),
    button('Cambiar mi decisión',()=>{
     try{state=i2ClearMultiRecovery(state);multiPreview=null;saveAndRender()}
     catch(e){showError(e)}
    })
   ])
  ]:[
   section('i2-incident-choices',[
    node('strong',{text:'¿Qué orden emites para las próximas jornadas?'}),
    ...actions.map(([kind,label,description])=>{
     const control=button(label,()=>{
      try{
       state=i2ConfirmIncidentResponse(state,kind);
       multiDraft=state.recoveryConfirmation.actions;
       // Solo las misiones con dos incidentes pasan al siguiente día
       // observable; las de un incidente conservan su cierre anterior.
       if(i2OperationalEventsForSeed(state.eventSeed).length>1){
        state={...state,incidentStep:1};
       }
       // After confirming, only tomorrow becomes observable.
       state={...state,incidentViewDay:checkpoint.decisionDay+1};
       persist();render();
      }catch(e){showError(e)}
     });
     return section('i2-incident-choice',[
      control,p(description,'footnote')
     ]);
    })
   ])
  ]),
  p('Comprar no elimina una parada. El turno de Recepción es un supuesto didáctico: comienza el día 3, aumenta la capacidad física y se cobra aunque los cupos queden ociosos.','footnote'),
  p(checkpoint.boundary,'footnote')
 ]);
 setActions({
  next:confirmed?'Ver consecuencias →':'',
  onNext:confirmed?()=>gameTransition('finish'):null,
  back:'← Revisar plan',
  onBack:()=>gameTransition('back')
 });
}
function observedDemandPanel({compact=false}={}){
 // Una vez mostrada la demanda, conservar la comparación en incidentes
 // y diario. No se llama mientras el evento permanece sellado.
 if(!state.reveal)throw new Error('Demanda observada todavía sellada');
 const revealed=i2DemandEventObserved(state);
 const delta=(revealed.varianceOrders>0?'+':'')+
  num.format(revealed.varianceOrders);
 const card=section('i2-demand-observed-hero'+(compact?' is-compact':''),[
  node('strong',{text:'DEMANDA REAL REVELADA · PLAN COMPROMETIDO'}),
  ...(compact?[
   p(num.format(revealed.plannedOrders)+' previstos → '+
    num.format(revealed.observedOrders)+' observados ('+delta+' pedidos).','note')
  ]:[
   section('metrics-grid i2-observed-demand',[
    section('metric-card',[
     node('span',{text:'Pedidos previstos'}),
     node('strong',{text:num.format(revealed.plannedOrders)+' pedidos'})
    ]),
    section('metric-card',[
     node('span',{text:'Demanda real observada'}),
     node('strong',{text:num.format(revealed.observedOrders)+' pedidos'})
    ]),
    p('Cambio real vs. previsto: '+delta+' pedidos','i2-demand-delta')
   ]),
   p('Las compras iniciales ya estaban comprometidas. No se reescriben después de conocer la demanda.','footnote')
  ])
 ]);
 card.setAttribute('aria-label','Demanda real observada después de revelar');
 return card;
}
function recoveryScene(){
 if(!state.reveal){state.phase='reveal';render();return}
 // Único acceso al evento observado, permitido solo tras la transición reveal.
 const reveal=i2DemandEventObserved(state);
 // Construir siempre el mismo plan original sin intervención para diagnosticar.
 const baseline=resultFor('wait');
 const diagnosis=i2ManagementDiagnosis(state,baseline);
 const situation=i2OperationalSituationCards(baseline);
 stage.textContent='Crisis · Recuperación';progress.style.width='92%';
 replace([
  p('DEMANDA SORPRESA · CASO REPRODUCIBLE','eyebrow'),
  heading(reveal.heading),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('observed-demand')]:[]),
  p('Se planificó una muestra de '+num.format(reveal.plannedOrders)+' pedidos, pero se observaron '+num.format(reveal.observedOrders)+'. El plan original quedó congelado. Ahora debes elegir cómo responder.','lead'),
  observedDemandPanel(),
  p(reveal.teaching,'note'),
  p(reveal.context,'note'),
  p(reveal.boundary,'footnote'),
  ...(state.eventSeed?[operationalIncidentOutcomePanel()]:[]),
  section('i2-operational-alerts',[
   node('strong',{text:'NOVEDADES DEL CD · PLAN ORIGINAL'}),
   p('El equipo informa señales físicas de la simulación antes de elegir un refuerzo.','note'),
   ...situation.incidents.map(item=>section('i2-operational-alert',[
    node('strong',{text:item.title}),
    p(num.format(item.quantity)+' '+item.unit+' · '+item.meaning,'note'),
    p('Nico pregunta: '+item.question,'footnote')
   ])),
   ...(situation.incidents.length===0?[p('Sin colas observadas en estas etapas del plan original. Revisa stock y capacidad antes de actuar.','note')]:[]),
   p(situation.note,'footnote')
  ]),
  managementDiagnosisPanel(diagnosis),
  ...(i2IsPickingPilot(state)?[
   p('Nico: el límite físico de Picking es conocido desde el inicio. Pregúntate si la recuperación que vas a comprar realmente altera ese límite. Puedes elegir no intervenir.','note')
  ]:[]),
  section('i2-recovery-nico-lead',[
   ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait('recovery-options')]:[]),
   section('i2-recovery-mentor-message',[
    node('strong',{text:'Nico · Tú diriges la recuperación'}),
    p('Puedes activar ninguna, una o varias acciones. Primero revisa dónde está el límite; después compara pedidos recuperados y gasto.','note'),
    p('No intervenir también es una decisión válida. Pagar refuerzos no garantiza pedidos adicionales.','footnote')
   ])
  ]),
  renderI2RecoveryAreaBoard(state,{
   onNavigate:(areaId,targetId,source)=>{
    const multi=root.querySelector('.multi-lever-panel');
    const classic=root.querySelector('.i2-classic-recovery');
    if(classic?.open){classic.open=false;classicOpened=false}
    if(multi&&!multi.open)multi.open=true;
    multiOpened=true;
    syncRecoveryModeFooter();
    const target=root.querySelector('#'+targetId);
    if(!target||target.disabled){
     showError(new Error('La acción de '+areaId+' no está habilitada en esta misión'));
     return;
    }
    target.scrollIntoView({block:'center',behavior:'auto'});
    target.focus({preventScroll:true});
   },
   onExplain:(area,reason,source)=>{
    const chosen=area.choices.find(c=>c.optionId===state.choices[area.id]);
    openI2HelpDialog({
     title:area.title+' · Estado gerencial',
     paragraphs:[
      'Política comprometida: '+(chosen?.label??'No disponible')+'.',
      reason,
      'La demanda ya fue revelada y las políticas iniciales no pueden modificarse retroactivamente. Aquí no existe una nueva orden física de esta área.',
      'Si el modelo incorpora esta orden en próximas fases, deberá tener fecha, costo, restricciones y un efecto verificable. Puedes seguir comparando las tres palancas reales disponibles.'
     ]
    },source);
   }
  }),
  section('i2-recovery-workbench-title',[
   node('strong',{text:'1 · Arma tu plan de acciones'}),
   p('Modo recomendado: marca cero, una o varias acciones, compara el servicio y gasto, y confirma DENTRO del panel. El botón inferior solo sirve para el modo clásico.','note')
  ]),
  renderI2MultiLeverPanel({
   state,objectives,draft:multiDraft,opened:multiOpened,preview:multiPreview,
   onDraft:next=>{multiDraft=next;multiPreview=null},
   onOpen:value=>{
    multiOpened=value;
    if(value){
     // Sólo puede estar activo un método de confirmación a la vez.
     const classic=root.querySelector('.i2-classic-recovery');
     if(classic?.open){classic.open=false;classicOpened=false}
    }
    syncRecoveryModeFooter();
   },
   onPreview:model=>{multiPreview=model},
   onConfirm:actions=>{
    state=i2ConfirmMultiRecovery(state,actions);
    multiDraft=state.recoveryConfirmation.actions;
    multiPreview=null;
    persist();gameTransition('finish');
   },
   onCancel:()=>{
    state=i2ClearMultiRecovery(state);multiPreview=null;
    persist();render();
   },
   onError:showError
  }),
  node('details',{className:'i2-classic-recovery'},[
   node('summary',{text:'O usar una decisión simple (modo clásico)'}),
   p('Modo alternativo: al abrir esta sección se habilita abajo «Confirmar opción simple». No combina intervenciones. Puedes cerrar este modo y volver a la estrategia recomendada sin confirmar nada.','footnote'),
   p('Selecciona una alternativa simple','option-heading'),
   section('choice-list',I2_RECOVERIES.map(c=>button(c.label,()=>{
    state=i2ClearMultiRecovery(state);
    state.recovery=c.optionId;preview=null;multiPreview=null;saveAndRender();
   },{selected:state.recovery===c.optionId}))),
   labeledSelect('Día de llegada o traslado', [1,2,5,10,13],state.arrivalDay,x=>{state.arrivalDay=x;preview=null;saveAndRender()}),
   labeledSelect('Cobertura de compra extraordinaria (%)',[0,25,50,75,100],state.coverage,x=>{state.coverage=x;preview=null;saveAndRender()}),
   section('impact-wrap',[
    node('button',{className:'impact-btn',text:'Consultar impacto potencial',attrs:{type:'button'}})
   ])
  ])
 ]);
 const classic=root.querySelector('.i2-classic-recovery');
 classic.open=classicOpened;
 classic.addEventListener('toggle',()=>{
  classicOpened=classic.open;
  if(classicOpened){
   // Al entrar al modo clásico, la mesa de acciones deja de estar activa.
   multiOpened=false;
   const multi=root.querySelector('.multi-lever-panel');
   if(multi?.open)multi.open=false;
  }
  syncRecoveryModeFooter();
 });
 const impact=root.querySelector('.impact-btn');
 impact.addEventListener('click',()=>{
  try{
   preview=resultFor();
   const safe=i2SafeScorecard(preview);
   const box=section('impact-result',[
    node('strong',{text:'Resultado estimado, no confirmado'}),
    p('Pedidos expedidos: '+num.format(safe.shippedOrders.value)+' / '+num.format(safe.actualOrders.value)),
    p('Mejora frente a no intervenir: '+num.format(safe.recoveredOrders.value)+' pedidos.'),
    p('Gasto incremental modelado: '+money.format(safe.incrementalExpense.value)+'.','note'),
    p('Costo total: desconocido. Expedición desde el CD no significa entrega al cliente.','footnote')
   ]);
   root.querySelector('.impact-wrap').append(box);
   impact.disabled=true;
  }catch(e){showError(e)}
 });
 updateFooter({beforeAdvance:()=>{
  i2SafeScorecard(resultFor());
  // Explicit legacy CTA cannot silently commit an old multi event.
  if(state.recoveryConfirmation)state=i2ClearMultiRecovery(state);
 }});
 syncRecoveryModeFooter();
 // I2-36.10: no se puede confirmar el modo clásico sin abrirlo.
 // La estrategia múltiple mantiene su propia confirmación explícita.
 function syncRecoveryModeFooter(){
  if(state.phase!=='recover'||state.eventSeed)return;
  if(classicOpened){
   primary.textContent='Confirmar opción simple →';
   primary.hidden=false;
   primary.disabled=false;
   primary.classList.add('recovery-classic-footer');
  }else{
   primary.hidden=true;
   primary.disabled=true;
   // Conservar el handler instalado por updateFooter: al abrir el modo
   // clásico el mismo botón debe funcionar sin reconstruir la escena.
   primary.classList.remove('recovery-classic-footer');
  }
 }
}
/** After revealing, the manager can review decisions without revising the sealed plan. */
function reviewScene(){
 if(!state.reveal||state.confirmedAreas.length!==I2_AREAS.length){
  showError(new Error('No hay un plan confirmado para revisar'));
  return;
 }
 stage.textContent='Crisis · Plan confirmado';progress.style.width='92%';
 const chosen=I2_AREAS.map(area=>{
  const decision=area.choices.find(choice=>choice.optionId===state.choices[area.id]);
  return section('area-detail',[
   node('strong',{text:area.title}),
   p(decision?.label??'Decisión no disponible','note')
  ]);
 });
 replace([
  p('PLAN ORIGINAL · SOLO LECTURA','eyebrow'),
  heading('Estas fueron tus ocho decisiones.'),
  p('La demanda real ya fue revelada. Puedes revisar el plan, pero no modificarlo ni cambiar las compras originales retroactivamente.','lead'),
  section('guide-box',[node('strong',{text:'Resumen de planificación'}),...chosen]),
  p('Volverás a la misma estrategia de recuperación con los valores que habías seleccionado.','footnote')
 ]);
 updateFooter();
}
/**
 * Confirmed multi-results: one canonical replay plus the existing scorecard.
 * Do not render base area diagnostics as effects of recovery.
 */
function multiResultsScene(){
 stage.textContent='Resultado · Acciones combinadas';progress.style.width='100%';
 let result,evaluation,board,trace,economics,learning;
 try{
  result=i2ConfirmedMultiOutcome(state);
  evaluation=i2EvaluateObjectives(result.scorecard,objectives);
  const original=resultFor('wait');
  board=i2ManagerResultBoard({state,scorecard:result.scorecard,
   baseline:original,objectives,mode:'multi'});
  trace=i2AreaPhysicalTimeline({state,baseline:original,scorecard:result.scorecard});
  economics=i2EconomicManagerReading({state,scorecard:result.scorecard,
   selected:result.economicEvidence,original:original.economicEvidence});
  learning=i2NicoEvidenceLearning({state,scorecard:result.scorecard,
   board,economics,objectives});
 }catch(e){showError(e);return}
 const score=result.scorecard,row=result.reading,a=result.event.actions;
 const actions=[
  a.urgentPurchase.enabled?'Compra urgente: '+a.urgentPurchase.coveragePercent+
   ' % del faltante, llegada día '+a.urgentPurchase.arrivalDay:null,
  a.reserveTransfer.enabled?'Traslado RESERVA-CD: día '+a.reserveTransfer.releaseDay:null,
  a.capacityBoost.enabled?'Refuerzo: +80 cupos/jornada':null,
  state.receivingResponse?'Refuerzo Recepción día '+state.receivingResponse.day+
   ': hasta '+state.receivingResponse.extraCapacitySkuUnits+' cupos SKU extra, '+
   money.format(state.receivingResponse.shiftCostCLP):null,
  state.operationalResponse?'Línea alternativa de Calidad día '+
   state.operationalResponse.day+': hasta '+state.operationalResponse.capacitySkuUnits+
   ' SKU, '+money.format(state.operationalResponse.shiftCostCLP):null
 ].filter(Boolean);
 const explain=p(score.recoveredOrders.value>0
  ?'El conjunto recuperó '+num.format(score.recoveredOrders.value)+
   ' pedidos respecto del plan original. Compara la mejora con el costo.'
  :'El conjunto no recuperó pedidos adicionales. Revisa si las compras llegaron a tiempo y si stock y capacidad estaban disponibles.','note');
 const status=section('management-evaluation',[
  node('strong',{text:'Evaluación gerencial del conjunto'}),...[
   ['Servicio de expedición',evaluation.service.status,
    evaluation.service.actualPercent.toFixed(1).replace('.',',')+
    ' % · meta '+evaluation.service.targetPercent+' %'],
   ['Gasto extra modelado',evaluation.expense.status,
    money.format(evaluation.expense.valueCLP)+' · límite '+money.format(evaluation.expense.budgetCLP)]
  ].map(([label,kind,value])=>section('management-traffic-row',[
   node('span',{className:'management-traffic status-'+kind,
    text:kind==='green'?'Adecuado':kind==='amber'?'Atención':'Crítico'}),
   node('strong',{text:label}),p(value,'note')
  ])),
  p(evaluation.allGreen?'Las dos metas didácticas se cumplieron, sin calcular rentabilidad integral.':
    'Una buena salida de pedidos no compensa automáticamente el exceso de costos.','footnote')
 ]);
 replace([
  p('CIERRE DÍA 12 · RECUPERACIÓN CONJUNTA','eyebrow'),
  heading('Las consecuencias de tu combinación.'), 
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait(nicoResultMoment(evaluation,score.recoveredOrders.value))]:[]),
  p('Demanda observada: '+num.format(score.actualOrders.value)+
   ' pedidos completos. Combinación confirmada y reproducida del mismo escenario SKU.','lead'),
  section('metrics-grid',[
   section('metric-card',[node('span',{text:'Expedidos desde CD'}),
    node('strong',{text:num.format(score.shippedOrders.value)})]),
   section('metric-card',[node('span',{text:'Pendientes día 12'}),
    node('strong',{text:num.format(score.pendingOrders.value)})])
  ]),
  nicoSixQuestionPanel(score,evaluation),
  ...(state.incidentStep===2?[
   section('i2-two-decision-summary',[
    node('strong',{text:'Tus dos decisiones, en orden de jornada'}),
    p('Primera respuesta: '+(
     state.incidentFirstActions.urgentPurchase.enabled?'compra urgente, ':'' )+
     (state.incidentFirstActions.reserveTransfer.enabled?'traslado de reserva.':'sin traslado de reserva.'),
     'note'),
    p('Segunda respuesta: '+({
     hold:'mantener sin nueva intervención',
     'quality-bridge':'línea alternativa de Calidad, con capacidad y costo limitados',
     'urgent-next':'compra urgente adicional',
     'reserve-next':'movilizar reserva aún disponible',
     'urgent-and-reserve':'compra urgente y reserva disponible'
    }[state.incidentSecondDecision])+'.','note'),
    p('La segunda decisión no puede cambiar los registros de las jornadas anteriores. El impacto final incluye ambos incidentes y ambos comandos físicos.','footnote')
   ])
  ]:[]),
  ...(state.eventSeed?[operationalIncidentOutcomePanel()]:[]),
  renderI2ManagerResultBoard(board),
  renderI2AreaPhysicalTimeline(trace),
  renderI2EconomicManagerPanel(economics),
  renderI2NicoEvidenceLearning(learning),
  ...(i2IsPickingPilot(state)?[pickingPilotDebriefPanel()]:[]),
  ...(i2IsQualityGuided(state)?[qualityGuidedDebriefPanel()]:[]),
  replayTradeoffPanel(),
  section('multi-committed-summary',[
   node('strong',{text:actions.length?'Acciones confirmadas':'Decisión: no intervenir'}),
   ...(actions.length?actions.map(x=>p(x,'note')):[p('No se contrataron acciones adicionales.','note')]),
   p('Plan original: '+num.format(score.baselineShipped.value)+
    ' expedidos · mejora conjunta '+num.format(score.recoveredOrders.value)+
    ' pedidos.','note'),
   p('Compra urgente '+money.format(row.urgentPurchaseValueCLP)+
    ' · recargo '+money.format(row.urgentSurchargeCLP)+
    ' · turnos extra '+money.format(row.extraCapacityCostCLP)+
    ' · línea alternativa de Calidad '+money.format(row.qualityBridgeCostCLP)+
    ' · turno Recepción '+money.format(row.receivingShiftCostCLP)+'.','footnote'),
   ...(state.receivingResponse?[
    p('El turno adicional de Recepción procesó '+num.format(row.receivingShiftUsedSkuUnits)+
     ' SKU por encima de la capacidad base el día '+state.receivingResponse.day+
     '. Costo fijo de '+money.format(row.receivingShiftCostCLP)+
     ', aunque haya cupos sin usar.','note')
   ]:[]),
   ...(state.operationalResponse?[
    p('La línea alternativa liberó '+num.format(row.qualityBridgeReleasedSkuUnits)+
     ' SKU (máximo contratado: '+state.operationalResponse.capacitySkuUnits+
     ') en el día '+state.operationalResponse.day+
     '. Se cobra el turno aunque quede capacidad ociosa.','note')
   ]:[]),
   p('Gasto incremental: '+money.format(score.incrementalExpense.value)+
    '. Compras originales comprometidas: '+money.format(score.committedOriginalPurchases.value)+
    '. No son dinero pagado ni costo operacional total.','note'),
   p('Traslados reserva: '+num.format(row.physicallyMovedReserveSkuUnits)+
    ' SKU · compras urgentes: '+num.format(row.orderedUrgentSkuUnits)+
    ' SKU · turnos extra cobrables: '+num.format(row.chargedExtraCapacityShifts)+
    ' · cupos adicionales ociosos: '+num.format(row.idleExtraSlots)+'.','footnote')
  ]),
  status,
  section('guide-box',[node('strong',{text:'La mirada de Nico'}),explain,
   p('Una intervención combinada puede costar dinero incluso si no mejora el servicio. Sus resultados se miden juntos, no sumando mejoras individuales.','note'),
   p('Un pedido expedido salió del CD, pero no sabemos si llegó al consumidor. No se conoce la productividad por persona-hora ni el costo total de operación.','footnote')
  ]),
  node('details',{className:'multi-committed-audit'},[
   node('summary',{text:'Ver trazabilidad de la confirmación'}),
   p('Misma semilla del reto, apertura SKU, compras originales y horizonte de 12 días.'),
   p('La comparación usa el escenario original congelado. El resultado se recalcula al abrir, no se guarda un libro físico nuevo.','note'),
   p('Costo total: desconocido; utilidad y entregas al cliente: no medidas.','footnote')
  ]),
  p(state.eventSeed?'En misiones con incidentes las órdenes confirmadas no se reescriben desde el cierre. Reinicia la misión para ensayar otra estrategia bajo las mismas condiciones.':
    'Para cambiar la combinación, usa «Revisar intervención». Para otra partida, usa «Jugar de nuevo».','footnote')
 ]);
 if(state.eventSeed){
  setActions({next:'Jugar de nuevo ↻',onNext:()=>gameTransition('restart')});
 }else updateFooter();
}
/** I2-35 · Optional comparison: same plan and seed, five classic recoveries.
 * This panel is observational and never alters the saved run or the SKU engine. */
/** Build only the summary initially: five canonical replays run ONLY on user demand.
 * That prevents redundant work on low-end phones and keeps result scene reactive. */
function replayTradeoffPanel(){
 const panel=node('details',{className:'i2-tradeoff-replay'},[
  node('summary',{text:'Laboratorio: comparar cinco alternativas clásicas · Nico'})
 ]);
 let loaded=false;
 panel.addEventListener('toggle',()=>{
  if(!panel.open||loaded)return;
  loaded=true;
  try{
   const scenario=i2ChallengeReplayMatrix({
    seed:state.seed,choices:state.choices,advanced:state.advanced,
    urgentArrivalDay:state.arrivalDay,purchaseCoveragePercent:state.coverage,
    operationalEvents:state.eventSeed?i2OperationalEventsForSeed(state.eventSeed):[]
   })[0];
   const labels={wait:'No intervenir',overtime:'Refuerzo',reserve:'Reserva',
    emergency:'Compra urgente',combined:'Compra + refuerzo'};
   panel.append(section('i2-replay-options',[
    p('Misma demanda observada ('+num.format(scenario.actualOrders)+
     ' pedidos), mismas ocho decisiones y las mismas compras originales. Solo cambia la recuperación. Esta comparación muestra el resultado conocido del escenario; no es una predicción disponible antes de decidir ni compara todas las combinaciones posibles.','note'),
    ...scenario.recoveries.map(r=>section('i2-replay-option-row',[
     node('strong',{text:labels[r.option]}),
     p('Expedidos '+num.format(r.shippedOrders)+' · pendientes '+
      num.format(r.pendingOrders)+' · servicio '+r.servicePercent.toFixed(1)+
      ' % · gasto extra '+money.format(r.incrementalExpenseCLP),'note'),
     p(r.clpPerRecoveredOrder===null
      ?'Costo por pedido recuperado: no calculable (no hubo recuperación neta).':
       'Costo incremental por pedido recuperado: '+money.format(r.clpPerRecoveredOrder)+
       '. No equivale al costo total.','footnote')
    ])),
    p(scenario.boundary,'footnote')
   ]));
  }catch(error){
   // Fail visibly on calculation errors; never fabricate a zero cost or score.
   console.error('I2-35 laboratorio:',error);
   panel.append(p('No se pudo calcular una comparación fiable para esta partida.','note'));
  }
 });
 return panel;
}
function resultsScene(){
 if(!state.reveal){state.phase='reveal';render();return}
 if(state.recoveryConfirmation){multiResultsScene();return}
 stage.textContent='Resultado · Aprendizaje';progress.style.width='100%';
 let data,score,evaluation,board,trace,economics,learning;
 try{
  data=resultFor();score=i2SafeScorecard(data);
  evaluation=i2EvaluateObjectives(score,objectives);
  const original=state.recovery==='wait'?data:resultFor('wait');
  board=i2ManagerResultBoard({state,scorecard:score,
   baseline:original,objectives,mode:'classic'});
  trace=i2AreaPhysicalTimeline({state,baseline:original,scorecard:score});
  economics=i2EconomicManagerReading({state,scorecard:score,
   selected:data.economicEvidence,original:original.economicEvidence});
  learning=i2NicoEvidenceLearning({state,scorecard:score,board,economics,objectives});
 }catch(e){showError(e);return}
 // Solo tras el reveal: lee el mismo compromiso original por SKU.
 const commercial=data.commercial;
 const forecast=section('commercial-result',[
  node('strong',{text:'Comercial · pronóstico versus realidad'}),
  section('commercial-result-pair',[
   p('Pronóstico: '+num.format(commercial.forecastOrders)+' pedidos de muestra'),
   p('Observados: '+num.format(commercial.actualOrders)+' pedidos')
  ]),
  p('Diferencia real − pronóstico: '+(commercial.varianceVsForecastOrders>0?'+':'')+
   num.format(commercial.varianceVsForecastOrders)+' pedidos. '+(
    commercial.errorDirection==='under'?'El plan subestimó la demanda.':
    commercial.errorDirection==='over'?'El plan sobreestimó la demanda.':
    'El pronóstico coincidió con la demanda observada.'
   )),
  p('Compras originales comprometidas: '+num.format(commercial.originalCommittedSkuUnits)+
   ' unidades SKU · '+money.format(commercial.originalCommittedValueCLP)+'.','note'),
  p('Compromiso no es pago ni gasto operativo total. Compras, capacidad y plazo también afectan el servicio.','footnote'),
  node('details',{className:'commercial-commitment-details'},[
   node('summary',{text:'Ver compras originales por SKU y día previsto'}),
   ...commercial.originalRows.map(row=>p(
    'SKU '+row.skuId+': '+num.format(row.committedSkuUnits)+
    ' unidades · llegada prevista día '+row.expectedArrivalDay
   ))
  ])
 ]);
 const planning=section('planning-outcome',[
  node('strong',{text:'Planificación · cobertura y compra original'}),
  p('Pronóstico utilizado: '+num.format(data.planning.forecastOrders)+' pedidos de muestra · cobertura '+data.planning.coveragePercent+' %.','note'),
  section('planning-coverage-numbers',[
   section('planning-coverage-number',[node('span',{text:'Unidades SKU comprometidas'}),
    node('strong',{text:num.format(data.planning.totalCommittedSkuUnits)})]),
   section('planning-coverage-number',[node('span',{text:'Valor de compromiso'}),
    node('strong',{text:money.format(data.planning.totalCommittedValueCLP)})])
  ]),
  p('El compromiso original se fijó antes de revelar la demanda y no cambió al seleccionar la recuperación. No equivale a pago ni costo total.','footnote'),
  node('details',{className:'planning-sku-detail'},[
   node('summary',{text:'Revisar el plan original por SKU'}),
   ...data.planning.rows.map(row=>p('SKU '+row.skuId+': '+num.format(row.originalCommittedSkuUnits)+
    ' unidades comprometidas · llegada prevista día '+row.nominalArrivalDay,'note'))
  ])
 ]);
 const purchasing=section('supplier-purchasing-outcome',[
  node('strong',{text:'Compras · ¿llegó realmente el abastecimiento?'}),
  p('Libro original del proveedor y Recepción, antes de cualquier recuperación.','note'),
  section('supplier-purchasing-metrics',[
   ...[['Comprometidas',data.purchasing.totals.orderedSkuUnits],
      ['Proveedor cumplió',data.purchasing.totals.fulfilledSkuUnits],
      ['Llegaron al CD',data.purchasing.totals.arrivedByCutoffSkuUnits],
      ['Recibidas en bodega',data.purchasing.totals.warehouseReceivedSkuUnits]]
     .map(([label,n])=>section('supplier-metric',[node('span',{text:label}),
      node('strong',{text:num.format(n)})]))
  ]),
  p('Faltante proveedor: '+num.format(data.purchasing.totals.supplierShortfallSkuUnits)+
   ' SKU · en tránsito al corte: '+num.format(data.purchasing.totals.inTransitSkuUnits)+
   ' SKU · esperando Recepción: '+num.format(data.purchasing.totals.waitingWarehouseSkuUnits)+' SKU.','note'),
  node('details',{className:'supplier-sku-detail'},[
   node('summary',{text:'Ver trazabilidad original por SKU'}),
   ...data.purchasing.rows.map(row=>section('supplier-sku-row',[
    node('strong',{text:'SKU '+row.skuId}),
    p('Pedidas '+num.format(row.orderedSkuUnits)+' · cumplidas '+num.format(row.fulfilledSkuUnits)+
     ' · llegada nominal día '+row.modeledArrivalDay),
    p('Recibidas físicamente '+num.format(row.warehouseReceivedSkuUnits)+
     ' · esperando muelle '+num.format(row.waitingWarehouseSkuUnits),'footnote')
   ]))
  ]),
  p(data.purchasing.boundary,'footnote')
 ]);
 const receive=data.receiving;
 const receivingOutcome=section('receiving-outcome',[
  node('strong',{text:'Recepción · qué sucedió en el muelle'}),
  section('receiving-capacity-numbers',[
   ...[['Llegaron al muelle',receive.totals.arrivedSkuUnits],
      ['Recibidas físicamente',receive.totals.receivedSkuUnits],
      ['Pendientes al cierre',receive.totals.waitingAtCutoffSkuUnits],
      ['Pico de cola',receive.totals.peakDockQueueSkuUnits]]
     .map(([label,value])=>section('receiving-capacity-number',[
      node('span',{text:label}),node('strong',{text:num.format(value)+' SKU'})]))
  ]),
  p(receive.totals.peakDockQueueSkuUnits>0
   ?'Hubo esperas en muelle: '+num.format(receive.totals.queueSkuDays)+
    ' SKU-días acumulados antes del cierre.'
   :'En esta muestra no se formó una cola de Recepción. Podrían existir faltantes o demoras en otras áreas.','note'),
  node('details',{className:'receiving-daily-details'},[
   node('summary',{text:'Ver llegadas y cola día por día'}),
   ...receive.rows.filter(d=>d.arrivedSkuUnits>0||
    d.receivedSkuUnits>0||d.endDockQueueSkuUnits>0)
    .map(d=>section('receiving-daily-row',[
     node('strong',{text:'Día '+d.day}),
     p('Llegadas: '+num.format(d.arrivedSkuUnits)+
       ' · Recepciones: '+num.format(d.receivedSkuUnits)+
       ' · En muelle: '+num.format(d.endDockQueueSkuUnits)+' SKU'),
     p('Espera más antigua: '+d.oldestWaitingDays+' días','footnote')
    ]))
  ]),
  p(receive.boundary,'footnote')
 ]);
 const q=data.quality;
 const qualityOutcome=section('quality-outcome',[
  node('strong',{text:'Calidad · unidades revisadas y en espera'}),
  section('quality-release-numbers',[
   ...[['Recibidas para revisión',q.totals.receivedSkuUnits],
      ['Liberadas',q.totals.releasedSkuUnits],
      ['Retenidas al cierre',q.totals.heldAtCutoffSkuUnits],
      ['Máximo retenido',q.totals.peakHeldSkuUnits]]
      .map(([label,n])=>section('quality-release-number',[
       node('span',{text:label}),
       node('strong',{text:num.format(n)+' SKU'})
      ]))
  ]),
  p(q.totals.peakHeldSkuUnits>0
   ?'Durante la misión hubo unidades esperando revisión. Acumulación: '+
    num.format(q.totals.pendingSkuDays)+' SKU-días de espera.'
   :'En esta muestra no quedaron unidades retenidas al cierre de las jornadas. Esto no garantiza que todos los pedidos fueran despachados.','note'),
  node('details',{className:'quality-daily-details'},[
   node('summary',{text:'Consultar revisión por día y por SKU'}),
   ...q.rows.filter(day=>day.receivedSkuUnits>0||
    day.releasedSkuUnits>0||day.heldEndOfDaySkuUnits>0)
    .map(day=>section('quality-daily-row',[
     node('strong',{text:'Día '+day.day}),
     p('Ingresaron: '+num.format(day.receivedSkuUnits)+
      ' · liberadas: '+num.format(day.releasedSkuUnits)+
      ' · en revisión: '+num.format(day.heldEndOfDaySkuUnits)+' SKU'),
     p('Espera más antigua: '+day.oldestHeldDays+' días','footnote')
    ])),
   ...q.bySku.map(sku=>p('SKU '+sku.skuId+': '+num.format(sku.releasedSkuUnits)+
    ' liberadas · '+num.format(sku.heldSkuUnits)+' en revisión','footnote'))
  ]),
  p(q.boundary,'footnote')
 ]);
 const inventory=data.inventory;
 const inventoryOutcome=section('inventory-outcome',[
  node('strong',{text:'Inventario · dónde quedaron las unidades'}),
  p('Estado al cierre del día 12, a partir del movimiento físico original del CD.','note'),
  section('inventory-metric-grid',[
   ...[['Físicamente en el CD',inventory.totals.physicallyOnSiteSkuUnits],
      ['Disponibles en PICK-FACE',inventory.totals.pickFaceSkuUnits],
      ['Verificables para Picking',inventory.totals.verifiableSkuUnits],
      ['Por conciliar en PICK-FACE',inventory.totals.notVerifiableSkuUnits],
      ['En RESERVA-CD',inventory.totals.reserveSkuUnits],
      ['Esperando Calidad',inventory.totals.heldQualitySkuUnits]]
    .map(([label,value])=>section('inventory-metric',[
     node('span',{text:label}),node('strong',{text:num.format(value)+' SKU'})
    ]))
  ]),
  p('Los verificables son parte del stock físico en PICK-FACE. Lo pendiente de conciliar no está perdido. Las unidades retenidas por Calidad y las de reserva también pertenecen al CD.','note'),
  node('details',{className:'inventory-details'},[
   node('summary',{text:'Consultar unidades por SKU y ubicación'}),
   ...inventory.bySku.map(row=>section('inventory-sku-row',[
    node('strong',{text:'SKU '+row.skuId}),
    p('PICK-FACE '+num.format(row.pickFaceSkuUnits)+' · verificables '+
      num.format(row.verifiableSkuUnits)+' · por conciliar '+
      num.format(row.notVerifiableSkuUnits)),
    p('Reserva '+num.format(row.reserveSkuUnits)+' · Calidad '+
      num.format(row.heldQualitySkuUnits)+' · preparados en staging '+
      num.format(row.stagingSkuUnits),'footnote')
   ])),
   p('Traslados desde reserva durante la misión: '+num.format(inventory.totals.movedFromReserveSkuUnits)+
     ' SKU (no suman stock nuevo).','footnote')
  ]),
  p(inventory.boundary,'footnote')
 ]);
 const picking=data.picking;
 const pickingOutcome=section('picking-outcome',[
  node('strong',{text:'Picking · plan original antes de tu recuperación'}),
  p('Estas cifras vienen del escenario sin intervención. El resumen de la misión sí incorpora la acción que elegiste. Úsalas para entender dónde comenzaste, no como resultado final de tu recuperación.','note'),
  section('picking-metric-grid',[
   ...[['Pedidos que esperaban',picking.totals.requestedOrders],
      ['Preparados completos',picking.totals.preparedOrders],
      ['Salieron sin intervención',picking.totals.dispatchedOrders],
      ['Preparados aún sin salir',picking.totals.preparedNotDispatchedOrders]]
    .map(([label,value])=>section('picking-metric',[
     node('span',{text:label}),node('strong',{text:num.format(value)+' pedidos'})
    ]))
  ]),
  p('Antes de intervenir, no alcanzaron a prepararse '+num.format(picking.totals.neverPreparedOrders)+
   ' pedidos. Eso puede deberse a falta de un SKU, capacidad u otra restricción; no se atribuye una causa única sin evidencia.','note'),
  node('details',{className:'picking-bom-details'},[
   node('summary',{text:'Ver pedidos y días del plan original (sin recuperación)'}),
   ...picking.byTemplate.map(row=>section('picking-type-row',[
    node('strong',{text:row.title+' · '+row.formula}),
    p('Pedidos '+num.format(row.requested)+' · completos '+num.format(row.prepared)+
      ' · expedidos '+num.format(row.dispatched))
   ])),
   ...picking.rows.filter(row=>row.preparedOrders||row.dispatchedOrders)
    .map(row=>p('Día '+row.day+': preparados '+num.format(row.preparedOrders)+
      ' · expedidos '+num.format(row.dispatchedOrders)+' pedidos','footnote'))
  ]),
  p(picking.boundary,'footnote')
 ]);
 const transport=data.transport;
 const transportOutcome=section('transport-outcome',[
  node('strong',{text:'Transporte · expedición del plan original sin recuperación'}),
  p('Estas cifras son del plan original, no de la recuperación seleccionada. No se suman con el resultado final.','note'),
  section('picking-metric-grid',[
   ...[['Salieron del CD',num.format(transport.totals.dispatchedOrders)+' pedidos'],
      ['Pendientes al día 12',num.format(transport.totals.pendingOrders)+' pedidos'],
      ['Preparados sin salir',num.format(transport.totals.preparedAwaitingDispatchOrders)+' pedidos'],
      ['Uso de capacidad nominal',transport.totals.nominalCapacityUsedPercent===null
       ?'Sin denominador':transport.totals.nominalCapacityUsedPercent.toFixed(1).replace('.',',')+' %']]
    .map(([label,value])=>section('picking-metric',[
     node('span',{text:label}),node('strong',{text:value})
    ]))
  ]),
  p('Capacidad modelada: '+(transport.capacitySkuUnitsPerDay===null?'sin límite físico':
   num.format(transport.capacitySkuUnitsPerDay)+' SKU/día')+
   '. Pedidos no preparados: '+num.format(transport.totals.neverPreparedOrders)+
   '. No se atribuye una causa sin prueba.','note'),
  node('details',{className:'picking-bom-details'},[
   node('summary',{text:'Ver expedición y pendientes por jornada'}),
   ...transport.rows.map(day=>p('Día '+day.day+
    ': expedidos '+num.format(day.dispatchedOrders)+' pedidos ('+
    num.format(day.dispatchedSkuUnits)+' SKU) · pendientes '+
    num.format(day.pendingOrders)+' · preparados en espera '+
    num.format(day.preparedAwaitingDispatchOrders),'footnote'))
  ]),
  p(transport.boundary,'footnote')
 ]);
 const overview=section('metrics-grid',[
  section('metric-card',[node('span',{text:'Expedidos del CD'}),node('strong',{text:num.format(score.shippedOrders.value)})]),
  section('metric-card',[node('span',{text:'Pendientes'}),node('strong',{text:num.format(score.pendingOrders.value)})])
 ]);
 const detail=node('details',{className:'learn-more'},[
  node('summary',{text:'Consultar indicadores y áreas'}),
  p('Antes de tu recuperación se expidieron '+num.format(score.baselineShipped.value)+' pedidos; la intervención cambió ese resultado en '+num.format(score.recoveredOrders.value)+'.'),
  p('Gasto incremental modelado: '+money.format(score.incrementalExpense.value)+'. El costo operacional total es desconocido.'),
  p('Compromiso de compras originales: '+money.format(score.committedOriginalPurchases.value)+' (no equivale a pago ni se suma otra vez al costo).','note'),
  p('Variación del proxy económico: '+money.format(score.economicProxyDelta.value)+' (no representa utilidad ni EBITDA).','note'),
  ...data.areaRows.map(a=>section('area-detail',[
   node('strong',{text:a.title}),p(a.headline,'note')
  ]))
 ]);
 replace([
  p('CIERRE DE CAMPAÑA · DÍA 12','eyebrow'),
  heading('Estas fueron las consecuencias de tus decisiones.'),
  ...(I2_NICO_ASSETS_READY?[nicoMomentPortrait(nicoResultMoment(evaluation,score.recoveredOrders.value))]:[]),
  p('Demanda real: '+num.format(score.actualOrders.value)+' pedidos completos. Resultados procedentes del mismo motor físico SKU de V1.','lead'),
  overview,
  nicoSixQuestionPanel(score,evaluation),
  renderI2ManagerResultBoard(board),
  renderI2AreaPhysicalTimeline(trace),
  renderI2EconomicManagerPanel(economics),
  renderI2NicoEvidenceLearning(learning),
  ...(i2IsPickingPilot(state)?[pickingPilotDebriefPanel()]:[]),
  ...(i2IsQualityGuided(state)?[qualityGuidedDebriefPanel()]:[]),
  replayTradeoffPanel(),
  forecast,
  planning,
  purchasing,
  receivingOutcome,
  qualityOutcome,
  inventoryOutcome,
  pickingOutcome,
  transportOutcome,
  section('management-evaluation',[
   node('strong',{text:'Tu gestión frente a las metas'}),
   ...[['Servicio de expedición',evaluation.service.status,
      evaluation.service.actualPercent.toFixed(1).replace('.',',')+' % / meta '+evaluation.service.targetPercent+' %',
      evaluation.service.description],
     ['Gasto extra modelado',evaluation.expense.status,
      money.format(evaluation.expense.valueCLP)+' / límite '+money.format(evaluation.expense.budgetCLP),
      evaluation.expense.description]].map(([label,status,value,description])=>
     section('management-traffic-row',[
      node('span',{className:'management-traffic status-'+status,text:
       status==='green'?'Adecuado':status==='amber'?'Atención':'Crítico'}),
      node('strong',{text:label}),p(value+' · '+description,'note')
     ])),
   p(evaluation.allGreen?'Las dos metas configuradas se cumplieron, sin afirmar rentabilidad total.':
     'Atención: un buen despacho no compensa una desviación crítica de costo o servicio.','note'),
   p('Evaluación didáctica de dos ejes. Costo total y productividad persona-hora: sin datos auditables.','footnote')
  ]),
  section('guide-box',[
   node('strong',{text:'Lección para gerencia'}),
   p(score.recoveredOrders.value>0?'La intervención recuperó pedidos frente a mantener el escenario sin actuar. Revisa también su costo.':'Esta decisión no recuperó pedidos adicionales antes del corte. A veces el plazo, el stock o varias restricciones simultáneas limitan la acción.'),
   p('Preparado no significa expedido. Salir del CD tampoco acredita entrega al cliente.'),
   p('El costo total, utilidad neta y EBITDA son desconocidos: sin datos contables completos, no son $0.','note')
  ]),
  detail,
  p('Simulación educativa, no operación real ni contabilidad completa.','footnote')
 ]);
 updateFooter();
}
function showError(e){
 console.error('Misión CD:',e);
 fail.textContent='No se pudo conciliar el resultado físico: '+(e?.message||'error desconocido');
}
function paintProgress(){
 const view=i2ProgressView(state);
 chapter.textContent=view.chapterLabel;
 progress.style.width=view.percent+'%';
 progressTrack.setAttribute('aria-valuenow',String(view.percent));
 progressTrack.setAttribute('aria-valuetext',view.chapterLabel+'; '+view.current+
  '; '+view.confirmed+' de '+view.totalAreas+' decisiones confirmadas');
}
function render(){
 fail.textContent='';
 reset.hidden=state.phase==='intro';
 if(state.phase==='intro')intro();
 else if(state.phase==='area')areaScene();
 else if(state.phase==='reveal')revealScene();
 else if(state.phase==='recover'){
  if(state.eventSeed)incidentResponseScene();else recoveryScene();
 }
 else if(state.phase==='review')reviewScene();
 else if(state.phase==='result')resultsScene();
 paintProgress();
}
mapOpen.addEventListener('click',()=>{
 const map=i2ProgressView(state);
 openI2HelpDialog({
  title:'Mapa de la misión · '+map.chapterLabel,
  paragraphs:[...map.mapParagraphs]
 },mapOpen);
});
reset.addEventListener('click',()=>{
 if(window.confirm('¿Reiniciar la campaña de Misión CD?')){state=init({seed:state.seed,advanced:state.advanced,eventSeed:state.eventSeed??null,
 guidedScenario:state.guidedScenario??null});preview=null;multiDraft=i2EmptyRecoveryActions();multiPreview=null;multiOpened=true;saveAndRender()}
});
render();
