import { C } from './constants.js';


export const CSS = `
.${C}{--jt-key:#e45649;--jt-str:#50a14f;--jt-num:#986801;--jt-bool:#0184bc;--jt-null:#a626a4;--jt-punct:#383a42;position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);container-type:inline-size;font-family:ui-monospace,"SFMono-Regular","Cascadia Mono",Consolas,"Liberation Mono",monospace}
body[data-ds-dark-theme] .${C}{--jt-key:#e06c75;--jt-str:#98c379;--jt-num:#d19a66;--jt-bool:#61afef;--jt-null:#c678dd;--jt-punct:#abb2bf}
.${C}-root{display:flex;flex-direction:column;height:100%;min-height:0;flex:1 1 auto}
.${C}-root>.${C}{flex:1 1 auto;height:auto;min-height:0}
.${C}-modebar{flex:none;display:flex;align-items:center;gap:4px;padding:5px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-modebtn{appearance:none;border:1px solid transparent;border-radius:5px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:1;padding:4px 9px;cursor:pointer}
.${C}-modebtn:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}
.${C}-modebtn[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active)}
.${C}-toolbar{flex:none;display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-btn{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:1;cursor:pointer;white-space:nowrap}
.${C}-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.${C}-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
.${C}-btn svg{display:block;flex:none}
.${C}-level{flex:none;height:24px;max-width:84px;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;padding:0 4px;outline:none}
.${C}-level:focus-visible{border-color:var(--dsw-alias-brand-primary)}
.${C}-stat{flex:none;margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;font-variant-numeric:tabular-nums}
.${C}-scroll{flex:1 1 auto;min-height:0;overflow:auto;padding:6px 0 32px;outline:none}
.${C}-row{position:relative;display:flex;align-items:baseline;gap:4px;padding-right:12px;font-size:12.5px;line-height:20px;white-space:pre;outline:none}
.${C}-row[data-branch="true"]{cursor:pointer}
.${C}-row[data-branch="true"]:hover{background:var(--dsw-alias-bg-layer-1)}
.${C}-row:focus-visible{box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary);border-radius:4px}
.${C}-row[data-match="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.${C}-row[data-active="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.${C}-row[data-selected="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent)}
.${C}-guides{position:absolute;top:0;bottom:0;pointer-events:none;background-image:repeating-linear-gradient(to right,var(--dsw-alias-border-l1) 0 1px,transparent 1px 14px);background-position:6px 0;opacity:.85}
.${C}-chev{flex:none;width:14px;height:14px;display:inline-flex;align-items:center;justify-content:center;align-self:center;color:var(--dsw-alias-state-idle-primary)}
.${C}-chev svg{transition:transform .12s ease}
.${C}-row[data-open="true"]>.${C}-chev svg{transform:rotate(90deg)}
.${C}-key{cursor:pointer}
.${C}-index{cursor:pointer}
.${C}-value{cursor:pointer}
.${C}-key{color:var(--jt-key)}
.${C}-index{color:var(--dsw-alias-state-idle-primary);font-variant-numeric:tabular-nums}
.${C}-punct{color:var(--jt-punct)}
.${C}-brace{color:var(--jt-punct);font-weight:500}
.${C}-colon{color:var(--jt-punct);margin-right:2px}
.${C}-count{display:inline-block;align-self:center;margin:0 4px;padding:0 5px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;font-variant-numeric:tabular-nums;vertical-align:baseline}
.${C}-preview{color:var(--dsw-alias-label-secondary);opacity:.72;margin-left:4px}
.${C}-row[data-branch="true"][data-open="false"]>.${C}-value{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${C}-value{flex:0 1 auto;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
.${C}-fill{flex:1 1 auto;min-width:0}
.${C}-status{flex:none;display:flex;align-items:center;gap:8px;padding:4px 10px;font-size:11px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}
.${C}-status[data-error="true"]{color:var(--dsw-alias-state-error-primary)}
.${C}-reload{flex:none;height:20px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);color:inherit;font:inherit;font-size:11px;cursor:pointer}
.${C}-prim[data-kind="string"]{color:var(--jt-str)}
.${C}-prim[data-kind="number"]{color:var(--jt-num);font-variant-numeric:tabular-nums}
.${C}-prim[data-kind="boolean"]{color:var(--jt-bool)}
.${C}-prim[data-kind="null"]{color:var(--jt-null)}
.${C}-state{flex:1 1 auto;min-height:0;overflow:auto;padding:24px 18px;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.${C}-state-title{font-size:13px;font-weight:600;color:var(--dsw-alias-state-error-primary)}
.${C}-state-msg{font-size:12px;color:var(--dsw-alias-label-primary);word-break:break-word}
.${C}-state-at{font-size:11px;color:var(--dsw-alias-label-secondary)}
.${C}-state-code{margin:0;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font:inherit;font-size:11.5px;line-height:1.5;overflow:auto;max-width:100%;white-space:pre}
.${C}-state-hint{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
.${C}-empty{padding:24px 18px;color:var(--dsw-alias-label-secondary);font-size:12px}
.${C}-crumbs{flex:none;display:flex;align-items:center;gap:8px;padding:5px 10px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11px;min-height:26px}
.${C}-path{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.${C}-path{display:flex;align-items:center;gap:2px}
.${C}-crumb{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:18px;padding:0 4px;border-radius:4px;cursor:pointer;white-space:nowrap}
.${C}-crumb:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.${C}-sep{flex:none;color:var(--dsw-alias-label-tertiary);opacity:.7}
.${C}-version{flex:none;color:var(--dsw-alias-label-tertiary);font-size:10px;opacity:.75}
.${C}-path[title=""]{color:var(--dsw-alias-label-secondary);opacity:.8}
.${C}-copy{flex:none;height:20px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer}
.${C}-copy:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
.${C}-btn[data-active="true"]{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-active)}
@container (max-width:340px){.${C}-stat{display:none}.${C}-btn-label{display:none}}
.${C}-modebar-spacer{flex:1 1 auto}
.${C}-pluginpanel{flex:none;display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:11.5px;max-height:40%;overflow:auto}
.${C}-plugin-head{display:flex;align-items:center;gap:8px;min-width:0}
.${C}-plugin-title{flex:none;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}
.${C}-plugin-hint{flex:1 1 auto;min-width:0;color:var(--dsw-alias-label-secondary);font-size:10.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.${C}-plugin-list{display:flex;flex-direction:column;gap:4px}
.${C}-plugin-row{display:flex;align-items:center;gap:6px;min-width:0;padding:3px 0;border-top:1px solid var(--dsw-alias-border-l1)}
.${C}-plugin-row[data-enabled="false"] .${C}-plugin-name{opacity:.55}
.${C}-plugin-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}
.${C}-plugin-desc{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary);font-size:10.5px}
.${C}-plugin-status{flex:0 0 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:10.5px}
.${C}-plugin-status[data-error="true"]{flex:1 1 auto;color:var(--dsw-alias-state-error-primary);white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere}
.${C}-plugin-remove{flex:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;padding:0 3px;font-size:13px;line-height:1;border-radius:4px}
.${C}-plugin-remove:hover{color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-bg-layer-2)}
.${C}-plugin-tag{flex:none;padding:1px 5px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;color:var(--dsw-alias-label-tertiary);font-size:9.5px;line-height:1.25}
.${C}-plugin-empty{color:var(--dsw-alias-label-tertiary);font-size:10.5px}
.${C}-pluginbar{flex:none;display:flex;align-items:center;justify-content:flex-end;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-viewbar{flex:none;display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-viewbar .${C}-search{flex:1 1 auto;max-width:none}
.${C}-pastedwrap{display:flex;flex-direction:column;height:100%;min-height:0;flex:1 1 auto}
.${C}-pastedwrap>.${C}{flex:1 1 auto;min-height:0;height:auto}
.${C}-pastebar{flex:none;display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.${C}-pasteoverlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.42)}
.${C}-pastebox{display:flex;flex-direction:column;gap:8px;width:min(720px,100%);max-height:85vh;padding:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 12px 40px rgba(0,0,0,.28)}
.${C}-pastehead{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:600}
.${C}-pastetext{flex:1 1 auto;min-height:220px;max-height:56vh;resize:vertical;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1.5;outline:none;white-space:pre;overflow:auto}
.${C}-pastetext:focus-visible{border-color:var(--dsw-alias-brand-primary)}
.${C}-pasteerror{font-size:12px;color:var(--dsw-alias-state-error-primary);white-space:pre-wrap;word-break:break-word}
.${C}-pasteactions{display:flex;align-items:center;justify-content:flex-end;gap:6px}
.${C}-sidebar-pasted{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
.${C}-sidebar-pasted>.${C}-root{flex:1 1 auto;min-height:0}
.${C}-pastetab{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%}
.${C}-pastetab-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;flex:1 1 auto;padding:24px;text-align:center;color:var(--dsw-alias-label-tertiary);font-size:12.5px}
.${C}-plugin-slot{display:inline-flex;align-items:center}
.${C}-rowact{flex:none;align-self:flex-start;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;margin-left:2px;padding:0 4px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;line-height:1;cursor:pointer;opacity:.55;transition:opacity .12s ease,background-color .12s ease,color .12s ease}
.${C}-row:hover .${C}-rowact,.${C}-row:focus-within .${C}-rowact{opacity:1}
.${C}-rowact:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.${C}-rowact:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px}
`;
