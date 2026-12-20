const validCounts = subject => {
  const total = Number(subject?.total);
  const present = Number(subject?.present);
  return Number.isFinite(total) && Number.isFinite(present) && total >= 0 && present >= 0 && present <= total;
};
const validTarget = subject => {
  const target = Number(subject?.target);
  return Number.isFinite(target) && target > 0 && target <= 100;
};
export const pct = subject => {
  if (!validCounts(subject) || Number(subject.total) === 0) return 0;
  return Number(subject.present) / Number(subject.total) * 100;
};
export const fmtPct = value => {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(2) : "0.00";
};
export const attendanceTone = (value,target,hasRecords=true) => {
  const percentage = Number(value);
  const goal = Number(target);
  if (!hasRecords || !Number.isFinite(percentage) || !Number.isFinite(goal) || goal <= 0 || goal > 100) return "untracked";
  return percentage < 60 ? "danger" : percentage < goal ? "warning" : percentage >= 95 ? "perfect" : "safe";
};
export const skips = subject => {
  if (!validCounts(subject) || !validTarget(subject) || Number(subject.total) <= 0) return 0;
  const target = Number(subject.target);
  const total = Number(subject.total);
  const present = Number(subject.present);
  return Math.max(0,Math.floor(present/(target/100)-total+1e-9));
};
export const recovery = subject => {
  if (!validCounts(subject) || !validTarget(subject)) return null;
  const target=Number(subject.target),total=Number(subject.total),present=Number(subject.present);
  if(target===100)return present===total?0:null;
  return Math.max(0,Math.ceil((target*total/100-present)/(1-target/100)-1e-9));
};
export const isAtRisk = subject => validCounts(subject) && validTarget(subject) && Number(subject.total)>0 && pct(subject)<Number(subject.target);
