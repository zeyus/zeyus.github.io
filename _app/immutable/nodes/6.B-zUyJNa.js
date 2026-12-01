import{t as e}from"../chunks/B0LuSl87.js";import{Q as t,X as n,ft as r,qt as i,tt as a,ut as o}from"../chunks/CxrWKOt8.js";import"../chunks/Ed1TrL0J.js";import{r as s,t as c}from"../chunks/BejVk-aI.js";import{t as l}from"../chunks/2h3xXOgO.js";var u={name:`ini`,aliases:[`toml`],register:{name:`ini`,aliases:[`toml`],caseInsensitive:!0,states:[{illegal:`\\S`,rules:[1,4,5,6]},{scope:`comment`,begin:`;`,end:`$`,rules:[2,3]},{scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:`(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):`,excludeBegin:!0,relevance:0},{begin:`[ ]+((?:I|a|is|so|us|to|at|if|in|it|on|[A-Za-z]+['](d|ve|re|ll|t|s|n)|[A-Za-z]+[-][a-z]+|[A-Za-z][a-z]{2,})[.]?[:]?([.][ ]|[ ])){3}`,end:`\\B|\\b`},{scope:`comment`,begin:`#`,end:`$`,rules:[2,3]},{scope:`section`,begin:`\\[+`,end:`\\]+`},{scope:`attr`,begin:`(?:[A-Za-z0-9_-]+|"(\\\\"|[^"])*"|'[^']*')(\\s*\\.\\s*(?:[A-Za-z0-9_-]+|"(\\\\"|[^"])*"|'[^']*'))*(?=\\s*=\\s*[^#\\s])`,end:`\\B|\\b`,starts:7},{begin:`\\B|\\b`,end:`$`,rules:[1,4,8,9,10,11,12,14,16,18,20,21]},{begin:`\\[`,end:`\\]`,relevance:0,rules:[1,4,9,10,11,12,14,16,18,20,21,8]},{scope:`literal`,begin:`\\bon|off|true|false|yes|no\\b`,end:`\\B|\\b`},{scope:`variable`,begin:`\\$[\\w\\d"][\\w\\d_]*`,end:`\\B|\\b`},{scope:`variable`,begin:`\\$\\{(.*?)\\}`,end:`\\B|\\b`},{scope:`string`,begin:`'''`,end:`'''`,relevance:10,rules:[13]},{begin:`\\\\[\\s\\S]`,end:`\\B|\\b`,relevance:0},{scope:`string`,begin:`"""`,end:`"""`,relevance:10,rules:[15]},{begin:`\\\\[\\s\\S]`,end:`\\B|\\b`,relevance:0},{scope:`string`,begin:`"`,end:`"`,rules:[17]},{begin:`\\\\[\\s\\S]`,end:`\\B|\\b`,relevance:0},{scope:`string`,begin:`'`,end:`'`,rules:[19]},{begin:`\\\\[\\s\\S]`,end:`\\B|\\b`,relevance:0},{scope:`number`,begin:`([+-]+)?[\\d]+_[\\d_]+`,end:`\\B|\\b`,relevance:0},{scope:`number`,begin:`\\b\\d+(\\.\\d+)?`,end:`\\B|\\b`,relevance:0}]}},d=t(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1);function f(e){var t=d(),f=o(t);l(f,{children:(e,t)=>{i();var r=a(`If you have a bunch of services or apps that require SSL certificates, but they do not run as
	root, they will not have access to /etc/letsencrypt so will fail when they load.`);n(e,r)},$$slots:{default:!0}});var p=r(f,2);l(p,{children:(e,t)=>{i();var r=a(`Here's a simple way to automatically copy the renewed certificates.`);n(e,r)},$$slots:{default:!0}});var m=r(p,2);l(m,{children:(e,t)=>{i();var r=a(`First, create a script /usr/bin/copy-certs`);n(e,r)},$$slots:{default:!0}});var h=r(m,2);c(h,{get lang(){return s},code:`#!/usr/bin/sh

# /usr/bin/copy-certs
# First non-root app/service
install -Dm 644 -o [service username] /etc/letsencrypt/live/[service domain]/fullchain.pem /path/to/service/readable/cert.pem
install -Dm 600 -o [service username] /etc/letsencrypt/live/[service domain]/privkey.pem /path/to/service/readable/key.pem

# same process for each additional app/service`});var g=r(h,2);l(g,{children:(e,t)=>{i();var r=a(`Then, set up a systemd unit and timer for running the copy script.`);n(e,r)},$$slots:{default:!0}});var _=r(g,2);l(_,{children:(e,t)=>{i();var r=a(`e.g. /usr/lib/systemd/system/copy-cert.timer :`);n(e,r)},$$slots:{default:!0}});var v=r(_,2);c(v,{get lang(){return u},code:`[Unit]
Description=Run certbot copy cert

[Timer]
OnCalendar=*-*-* 00,03,06,09,12,15,18,21:00:00
RandomizedDelaySec=2h
Persistent=true

[Install]
WantedBy=timers.target`});var y=r(v,2);l(y,{children:(e,t)=>{i();var r=a(`e.g. /usr/lib/systemd/system/copy-cert.service :`);n(e,r)},$$slots:{default:!0}});var b=r(y,2);c(b,{get lang(){return u},code:`[Unit]
Description=Copy certs
Documentation=https://eff-certbot.readthedocs.io/en/stable/

[Service]
Type=oneshot
ExecStart=/usr/bin/copy-certs
PrivateTmp=true`});var x=r(b,2);l(x,{children:(e,t)=>{i();var r=a(`Then, you need to run a few things`);n(e,r)},$$slots:{default:!0}});var S=r(x,2);c(S,{get lang(){return s},code:`# first make the script executable
sudo chmod +x /usr/bin/copy-certs

# make sure it can be found
sudo systemctl daemon-reload

# then enable and start the timer
sudo systemctl enable --now copy-cert.timer

# test it out
sudo systemctl start copy-cert

# if it works you should see the copied certs in their
# new locations and you can confirm the timer is working with
sudo systemctl list-timers copy-cert.timer
# and you can see if the script executed successfully with
sudo systemctl status copy-cert`}),n(e,t)}export{f as component,e as universal};