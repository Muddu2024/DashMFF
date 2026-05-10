export const economicEvents = [
  {date:'2026-05-12', time:'08:30 ET', name:'CPI', impact:'High', forecast:'3.1%', previous:'3.2%'},
  {date:'2026-05-14', time:'14:00 ET', name:'FOMC Minutes', impact:'High', forecast:'—', previous:'—'},
  {date:'2026-05-30', time:'08:30 ET', name:'NFP', impact:'High', forecast:'180K', previous:'175K'},
  {date:'2026-06-25', time:'08:30 ET', name:'GDP', impact:'High', forecast:'2.1%', previous:'1.8%'}
];
export const officialNews = [
  {title:'Connect this card to official MyFundedFutures RSS/API or admin CMS.', source:'MFF Official', time:'Live source placeholder'},
  {title:'Rule updates should be synced from an official source before enforcing them.', source:'MFF Official', time:'Compliance note'}
];
export const industryNews = [
  {title:'Connect to your preferred industry RSS feeds for funded futures updates.', source:'Industry Feed', time:'Live source placeholder'},
  {title:'Show rule changes, payout updates, and new firm launches here.', source:'Industry Feed', time:'Product spec'}
];
export const demoAccounts = [
  {id:'acc-1', name:'Rapid 50K #1', plan:'Rapid-50K', phase:'eval', purchaseDate:'2026-05-06', lastTradeDate:'2026-05-09', journal:[
    {date:'2026-05-07', pnl:1200, contracts:2, contractType:'mini', instrument:'ES', notes:'Clean open drive setup.', mistakes:[]},
    {date:'2026-05-08', pnl:-380, contracts:3, contractType:'micro', instrument:'MES', notes:'Revenge traded after first loss.', mistakes:['Revenge trade','Oversized position']},
    {date:'2026-05-09', pnl:880, contracts:2, contractType:'mini', instrument:'NQ', notes:'Good trend day.', mistakes:['Early exit']}
  ]},
  {id:'acc-2', name:'Builder 50K', plan:'Builder-50K', phase:'eval', purchaseDate:'2026-05-05', lastTradeDate:'2026-05-10', journal:[
    {date:'2026-05-08', pnl:650, contracts:2, contractType:'mini', instrument:'ES', notes:'Followed plan.', mistakes:[]},
    {date:'2026-05-10', pnl:-220, contracts:1, contractType:'mini', instrument:'NQ', notes:'Stopped early.', mistakes:[]}
  ]}
];
