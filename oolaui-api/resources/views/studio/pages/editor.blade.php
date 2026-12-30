@extends('studio.layouts.app')
@section('title', $page->exists ? 'Edit Page' : 'Create Page')
@section('content')
<style>
.designer{display:grid;grid-template-columns:210px minmax(0,1fr) 245px;gap:12px;align-items:start}.designer-panel{background:#fff;border:1px solid var(--line);border-radius:8px;padding:13px}.tool-list{display:grid;gap:7px}.tool{width:100%;justify-content:flex-start}.canvas{background:#e9eef4;border:1px solid #d4dde7;border-radius:8px;padding:18px;min-height:480px}.canvas-page{min-height:440px;background:#fff;border:1px solid #d5dce5;box-shadow:0 5px 18px #24344b12;padding:12px;display:flex;flex-direction:column;gap:9px}.canvas-region{border:1px dashed #b9c6d5;background:#f7f9fb;padding:9px;border-radius:5px;min-height:32px}.canvas-region[data-region="content"]{flex:1;min-height:250px}.component{position:relative;border:1px solid #cbd6e2;border-radius:5px;background:white;padding:12px;margin:6px 0;cursor:move}.component.selected{outline:2px solid #20a995;border-color:#20a995}.component p{margin:4px 0;color:#66758a}.component h2,.component h3{margin:0 0 5px}.component-actions{display:flex;gap:5px;margin-top:8px}.component-actions button{font-size:10px;padding:3px 7px}.props label{display:block;font-size:11px;font-weight:700;margin:10px 0 4px}.props input,.props textarea,.props select{width:100%}.designer-toolbar{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:12px;flex-wrap:wrap}.drop-hint{font-size:11px;color:#75849a;text-align:center;padding:8px}.empty-canvas{color:#8492a5;text-align:center;padding:40px 10px;font-size:12px}@media(max-width:1000px){.designer{grid-template-columns:1fr}.canvas{min-height:300px}}
</style>
<div class="page-head"><div><div class="eyebrow">Visual workspace</div><h1>{{ $page->exists ? 'Edit page' : 'Create page' }}</h1><p class="lead">Add components, arrange them on the canvas and edit their properties.</p></div><a class="btn" href="{{ route('studio.pages.index') }}">Back to pages</a></div>
<form method="POST" action="{{ $page->exists ? route('studio.pages.update', $page) : route('studio.pages.store') }}" id="page-form">
@csrf @if($page->exists) @method('PUT') @endif
<div class="designer-toolbar">
    <div class="actions"><input name="name" value="{{ old('name', $page->name) }}" placeholder="Page name" required style="width:190px"><input name="slug" value="{{ old('slug', $page->slug) }}" placeholder="page-slug" required style="width:160px"><select name="template_id" style="width:190px"><option value="">Custom layout</option>@foreach($templates as $template)<option value="{{ $template->id }}" @selected(old('template_id', $page->template_id)==$template->id)>{{ $template->name }}</option>@endforeach</select></div>
    <button class="btn btn-primary" type="submit">Save page</button>
</div>
<input type="hidden" name="description" value="{{ old('description', $page->description) }}">
<input type="hidden" name="content_json" id="content-json">
<div class="designer">
    <aside class="designer-panel"><h2>Component toolbox</h2><p class="muted small">Select a component to add it to the content area.</p><div class="tool-list">
        <button type="button" class="btn tool" data-add="heading">＋ Heading</button><button type="button" class="btn tool" data-add="text">＋ Text block</button><button type="button" class="btn tool" data-add="button">＋ Button</button><button type="button" class="btn tool" data-add="card">＋ Card</button><button type="button" class="btn tool" data-add="image">＋ Image placeholder</button><button type="button" class="btn tool" data-add="divider">＋ Divider</button>
    </div><div class="divider"></div><span class="muted small">Tip: drag components to reorder them.</span></aside>
    <section class="canvas"><div class="canvas-page">
        <div class="canvas-region" data-region="header"><strong>Header region</strong></div>
        <div class="canvas-region" data-region="content"><div class="drop-hint">Drop or add components here</div><div id="component-canvas"></div></div>
        <div class="canvas-region" data-region="footer"><strong>Footer region</strong></div>
    </div></section>
    <aside class="designer-panel props"><h2>Properties</h2><div id="property-editor" class="muted small">Select a component on the canvas to edit its properties.</div></aside>
</div>
</form>
@php
    $initialContent = $page->content ?? ['regions' => ['header', 'left_sidebar', 'content', 'footer'], 'components' => []];
@endphp
<script type="application/json" id="initial-page-data">{!! json_encode($initialContent, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) !!}</script>
<script>
document.addEventListener('DOMContentLoaded',()=>{
 const initial = JSON.parse(document.getElementById('initial-page-data').textContent);
 let components=Array.isArray(initial.components)?initial.components:[];
 let selected=null,dragged=null;
 const canvas=document.getElementById('component-canvas'), props=document.getElementById('property-editor');
 const defaults={heading:{type:'heading',text:'Your heading',level:'h2'},text:{type:'text',text:'Add your content here.'},button:{type:'button',text:'Learn more',url:'#'},card:{type:'card',text:'Card title',body:'Add a short description.'},image:{type:'image',text:'Image placeholder'},divider:{type:'divider'}};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
 function render(){
  canvas.innerHTML='';
  if(!components.length){canvas.innerHTML='<div class="empty-canvas">Your content canvas is empty. Add a component from the toolbox.</div>';}
  components.forEach((c,i)=>{
   const el=document.createElement('div');el.className='component'+(selected===i?' selected':'');el.draggable=true;el.dataset.index=i;
   if(c.type==='heading')el.innerHTML=`<${c.level||'h2'}>${esc(c.text)}</${c.level||'h2'}>`;
   else if(c.type==='text')el.innerHTML=`<p>${esc(c.text)}</p>`;
   else if(c.type==='button')el.innerHTML=`<button class="btn btn-primary" type="button">${esc(c.text)}</button>`;
   else if(c.type==='card')el.innerHTML=`<strong>${esc(c.text)}</strong><p>${esc(c.body)}</p>`;
   else if(c.type==='image')el.innerHTML=`<div style="height:95px;background:#edf1f5;display:grid;place-items:center;color:#77869a">${esc(c.text)}</div>`;
   else el.innerHTML='<hr>';
   el.addEventListener('click',()=>{selected=i;render();});
   el.addEventListener('dragstart',()=>{dragged=i;});
   el.addEventListener('dragover',e=>e.preventDefault());
   el.addEventListener('drop',e=>{e.preventDefault();if(dragged===null)return;const moved=components.splice(dragged,1)[0];components.splice(i,0,moved);dragged=null;selected=i;render();});
   canvas.appendChild(el);
  });
  renderProps();
  document.getElementById('content-json').value=JSON.stringify({regions:initial.regions||['header','left_sidebar','content','footer'],components});
 }
 function renderProps(){
  if(selected===null||!components[selected]){props.innerHTML='<span class="muted small">Select a component on the canvas to edit its properties.</span>';return;}
  const c=components[selected];
  let html='';
  if(c.type!=='divider'){html+=`<label>Text</label><textarea id="prop-text">${esc(c.text||'')}</textarea>`;}
  if(c.type==='heading')html+='<label>Heading level</label><select id="prop-level"><option value="h2">H2</option><option value="h3">H3</option><option value="h4">H4</option></select>';
  if(c.type==='card')html+=`<label>Body</label><textarea id="prop-body">${esc(c.body||'')}</textarea>`;
  if(c.type==='button')html+=`<label>Link URL</label><input id="prop-url" value="${esc(c.url||'#')}">`;
  html+='<div class="component-actions"><button type="button" class="btn" id="move-up">Move up</button><button type="button" class="btn" id="move-down">Move down</button><button type="button" class="btn btn-danger" id="remove">Remove</button></div>';
  props.innerHTML=html;
  if(c.type==='heading')document.getElementById('prop-level').value=c.level||'h2';
  const bind=(id,key)=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{c[key]=el.value;render();});};
  bind('prop-text','text');bind('prop-body','body');bind('prop-url','url');
  const level=document.getElementById('prop-level');if(level)level.addEventListener('change',()=>{c.level=level.value;render();});
  document.getElementById('remove').onclick=()=>{components.splice(selected,1);selected=null;render();};
  document.getElementById('move-up').onclick=()=>{if(selected>0){[components[selected-1],components[selected]]=[components[selected],components[selected-1]];selected--;render();}};
  document.getElementById('move-down').onclick=()=>{if(selected<components.length-1){[components[selected+1],components[selected]]=[components[selected],components[selected+1]];selected++;render();}};
 }
 document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>{components.push({...defaults[b.dataset.add]});selected=components.length-1;render();}));
 document.getElementById('page-form').addEventListener('submit',()=>{document.getElementById('content-json').value=JSON.stringify({regions:initial.regions||['header','left_sidebar','content','footer'],components});});
 render();
});
</script>
@endsection
