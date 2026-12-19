-- Students could self-assign role = 'staff' when creating their profile.
drop policy "Students can create their profile" on public.profiles;
create policy "Students can create their profile" on public.profiles for insert to authenticated with check (id = auth.uid() and role = 'student');

-- Students could insert a claim that was already 'approved'.
drop policy "Students can submit their own claims" on public.claims;
create policy "Students can submit their own claims" on public.claims for insert to authenticated with check (student_id = auth.uid() and status = 'pending');
