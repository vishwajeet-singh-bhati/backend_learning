-- KEYS[1]: unique fixed-window key; ARGV[1]: limit; ARGV[2]: TTL in seconds
local n=redis.call('INCR',KEYS[1])
if n==1 then redis.call('EXPIRE',KEYS[1],tonumber(ARGV[2])) end
if n>tonumber(ARGV[1]) then return {0,n} end
return {1,n}
