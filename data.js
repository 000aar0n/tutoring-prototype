// Edit here. Keep IDs stable. Admin can download a replacement for this file.
const BUSINESS_NAME = "";
const catalog = {
  "AP classes": ["AP Calculus AB","AP Calculus BC","AP Biology","AP Chemistry","AP Physics","AP US History","AP World History","AP English Language","AP English Literature","AP Psychology","AP Statistics","AP Computer Science","AP Economics"],
  "SAT": ["SAT Math","SAT Reading and Writing"],
  "Core subjects": ["Algebra","Geometry","Precalculus","Chemistry","Biology","Physics","English","History","Spanish","French"]
};
// Use unique string IDs. A person can have a tutor profile and any number of project roles.
// schools: {id,name,city,state,status} status is "live" or "waitlist"
// people: {id,name,email,tutor?} where tutor is {schoolId,grade,subjects:[{subject,scoreOrGrade}],schoolClasses:[{className,teacher,grade}],hoursPerWeek,takesServiceSessions,bio}
// projects: {id,name,organization,code,members:[{personId,role}],sessions:[{date,time,subject,tutorId,studentIds,place}]}
const initialData = {schools:[], people:[], projects:[]};
