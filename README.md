# Reference

- https://docs.postgrest.org/en/v16/

# SQL

```
SELECT *
FROM todo
WHERE title LIKE '%react%' # filter 3️⃣
ORDER BY id DESC # sort 2️⃣
LIMIT 5 OFFSET 0; # pagination 1️⃣
```

```
SELECT id, title # field 4️⃣
FROM todo
WHERE title LIKE '%react%'
  and is_completed = true # filter 3️⃣
ORDER BY id DESC, title ASC # sort 2️⃣
LIMIT 5 OFFSET 0; # pagination 1️⃣

# filter 3️⃣
title LIKE '%react%' # fuzzy query
status = 'active'
status IN ('active', 'pending') # OR
age BETWEEN 18 AND 30 # numerical range [18, 30]
created_at >= :from AND created_at < :to # time range [from, to)

# include / expand
JOIN

# aggregation
GROUP BY
HAVING
```

# Query Parameters (Map)

## 1️⃣ Pagination

```
# ######################## pagination 1 ########################
?page=1
# limit = 5 # .env
# offset = (page - 1) * limit
# LIMIT 5 OFFSET 0

# Offset Pagination / Page-based Pagination
# Dashboard scene ✅
# It can jump pages, but deep pagination is slow

# ######################## pagination 2 ########################
?cursor=xxx
# limit = 20 # .env
# WHERE id > ? ORDER BY id LIMIT 20
# WHERE id > :cursor ORDER BY id ASC LIMIT 20
# WHERE id < :cursor ORDER BY id DESC LIMIT 20

# Cursor Pagination
# Information flow, infinite scrolling ✅
# It is suitable for large volumes of data and has stable performance, but it is not convenient to skip pages
```

## 2️⃣ Sort

```
# ######################## sort 1 ########################
&sortOrder=desc # or asc
# default for id field 🐙

# ######################## sort 2 ########################
&sortOrder=desc
&orderBy=createdAt,views

# ######################## sort 3 ########################
&sort=createdAt:desc,views:asc
# DSL, only one query param
```

## 3️⃣ Filter

```
# ######################## filter 1 ########################
&query=react
# default for title field 🐙
# WHERE title LIKE '%react%'

# ######################## filter 2 ########################
&title=react
&status=published
# from entity field

# ######################## filter 3 ########################
&views[gt]=100
&views[lt]=1000
&createdAt[gte]=2024-01-01
# operation symbol

# ######################## filter 4 ########################
&filter=views>100,status=published
# DSL, only one query param
```

```
&search=react
# WHERE title LIKE '%react%' OR content LIKE '%react%'
# full text search - ElasticSearch
```

## 4️⃣ Field

```
&fields=id,title,createdAt
# field / projection; populate - GraphQL
```
