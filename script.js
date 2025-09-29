document.addEventListener('DOMContentLoaded',function(){
  const form=document.getElementById('reply-form');
  const feedback=document.getElementById('form-feedback');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    const to=document.getElementById('to').value;
    const subject=document.getElementById('subject').value;
    const body=document.getElementById('body').value;
    if(!to){feedback.textContent='Please enter recipient email';return;}
    const mailto=`mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href=mailto;
    feedback.textContent='Opening your email app...';
  });
  document.getElementById('copy-btn').addEventListener('click',()=>{
    navigator.clipboard.writeText(document.getElementById('body').value);
    feedback.textContent='Message copied to clipboard';
  });
  document.getElementById('reset-btn').addEventListener('click',()=>{
    form.reset();feedback.textContent='Form reset';
  });
});
