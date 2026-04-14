-- WARNING: This schema is for context only and is not meant to be run.

-- Table order and constraints may not be valid for execution.

CREATE TABLE public.customers (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

company\_name character varying NOT NULL,

company\_type character varying CHECK (company\_type::text = ANY (ARRAY['individual'::character varying, 'pt'::character varying, 'cv'::character varying, 'firm'::character varying, 'foundation'::character varying, 'cooperative'::character varying, 'government'::character varying]::text[])),

pic\_name character varying NOT NULL,

pic\_title character varying,

pic\_phone character varying NOT NULL,

pic\_email character varying,

address text NOT NULL,

city character varying,

province character varying,

postal\_code character varying,

country character varying DEFAULT 'Indonesia'::character varying,

tax\_id character varying,

business\_license\_number character varying,

industry\_type character varying,

annual\_revenue\_range character varying,

credit\_limit numeric,

payment\_terms character varying,

status character varying DEFAULT 'active'::character varying CHECK (status::text = ANY (ARRAY['active'::character varying, 'inactive'::character varying, 'blacklisted'::character varying]::text[])),

notes text,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT customers\_pkey PRIMARY KEY (id),

CONSTRAINT customers\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.engineering\_designs (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

project\_id uuid NOT NULL,

design\_code character varying NOT NULL,

design\_name character varying NOT NULL,

design\_type character varying CHECK (design\_type::text = ANY (ARRAY['layout'::character varying, 'electrical'::character varying, 'structural'::character varying, 'solar'::character varying, 'mechanical'::character varying, 'civil'::character varying, 'single\_line'::character varying, '3d\_model'::character varying]::text[])),

version character varying DEFAULT '1.0'::character varying,

status character varying DEFAULT 'draft'::character varying CHECK (status::text = ANY (ARRAY['draft'::character varying, 'review'::character varying, 'approved'::character varying, 'rejected'::character varying, 'revised'::character varying, 'final'::character varying]::text[])),

designer\_id uuid,

reviewer\_id uuid,

approver\_id uuid,

design\_date date,

review\_date date,

approval\_date date,

file\_url text,

file\_size bigint,

file\_format character varying,

description text,

specifications jsonb,

calculations jsonb,

materials\_list jsonb,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT engineering\_designs\_pkey PRIMARY KEY (id),

CONSTRAINT engineering\_designs\_project\_id\_fkey FOREIGN KEY (project\_id) REFERENCES public.projects(id),

CONSTRAINT engineering\_designs\_designer\_id\_fkey FOREIGN KEY (designer\_id) REFERENCES public.users\_profile(id),

CONSTRAINT engineering\_designs\_reviewer\_id\_fkey FOREIGN KEY (reviewer\_id) REFERENCES public.users\_profile(id),

CONSTRAINT engineering\_designs\_approver\_id\_fkey FOREIGN KEY (approver\_id) REFERENCES public.users\_profile(id),

CONSTRAINT engineering\_designs\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.epc\_partners (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

company\_name character varying NOT NULL,

company\_type character varying CHECK (company\_type::text = ANY (ARRAY['pt'::character varying, 'cv'::character varying, 'firm'::character varying, 'foreign'::character varying, 'joint\_venture'::character varying]::text[])),

legal\_name character varying,

business\_license\_number character varying,

tax\_id character varying,

siujk\_number character varying,

qualification\_level character varying CHECK (qualification\_level::text = ANY (ARRAY['m1'::character varying, 'm2'::character varying, 'm3'::character varying, 'b1'::character varying, 'b2'::character varying, 'b3'::character varying, 'k1'::character varying, 'k2'::character varying, 'k3'::character varying]::text[])),

expertise\_areas ARRAY,

max\_project\_value numeric,

address text NOT NULL,

city character varying,

province character varying,

postal\_code character varying,

country character varying DEFAULT 'Indonesia'::character varying,

pic\_name character varying NOT NULL,

pic\_title character varying,

pic\_phone character varying NOT NULL,

pic\_email character varying,

website character varying,

established\_year integer,

employee\_count integer,

annual\_revenue numeric,

certifications jsonb,

past\_projects jsonb,

rating numeric CHECK (rating >= 0::numeric AND rating <= 5::numeric),

status character varying DEFAULT 'active'::character varying CHECK (status::text = ANY (ARRAY['active'::character varying, 'inactive'::character varying, 'blacklisted'::character varying, 'under\_review'::character varying]::text[])),

notes text,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT epc\_partners\_pkey PRIMARY KEY (id),

CONSTRAINT epc\_partners\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.epc\_tenders (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

project\_id uuid NOT NULL,

tender\_code character varying NOT NULL UNIQUE,

tender\_name character varying NOT NULL,

tender\_type character varying CHECK (tender\_type::text = ANY (ARRAY['open'::character varying, 'limited'::character varying, 'direct'::character varying, 'emergency'::character varying]::text[])),

scope\_of\_work text NOT NULL,

estimated\_value numeric NOT NULL,

bid\_bond\_amount numeric,

performance\_bond\_amount numeric,

publication\_date date,

bid\_submission\_deadline date,

bid\_opening\_date date,

evaluation\_period\_days integer DEFAULT 30,

status character varying DEFAULT 'preparation'::character varying CHECK (status::text = ANY (ARRAY['preparation'::character varying, 'published'::character varying, 'evaluation'::character varying, 'negotiation'::character varying, 'awarded'::character varying, 'cancelled'::character varying, 'failed'::character varying]::text[])),

awarded\_to\_epc\_id uuid,

awarded\_value numeric,

awarded\_date date,

contract\_start\_date date,

contract\_completion\_date date,

requirements jsonb,

evaluation\_criteria jsonb,

tender\_documents jsonb DEFAULT '[]'::jsonb,

received\_bids jsonb DEFAULT '[]'::jsonb,

evaluation\_results jsonb,

notes text,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT epc\_tenders\_pkey PRIMARY KEY (id),

CONSTRAINT epc\_tenders\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id),

CONSTRAINT epc\_tenders\_project\_id\_fkey FOREIGN KEY (project\_id) REFERENCES public.projects(id),

CONSTRAINT epc\_tenders\_awarded\_to\_epc\_id\_fkey FOREIGN KEY (awarded\_to\_epc\_id) REFERENCES public.epc\_partners(id)

);

CREATE TABLE public.inventory\_items (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

item\_code character varying NOT NULL UNIQUE,

item\_name character varying NOT NULL,

item\_category character varying CHECK (item\_category::text = ANY (ARRAY['solar\_panel'::character varying, 'inverter'::character varying, 'structure'::character varying, 'cable'::character varying, 'transformer'::character varying, 'battery'::character varying, 'monitoring'::character varying, 'balance\_of\_system'::character varying, 'tool'::character varying, 'consumable'::character varying]::text[])),

item\_type character varying CHECK (item\_type::text = ANY (ARRAY['material'::character varying, 'equipment'::character varying, 'tool'::character varying, 'consumable'::character varying, 'spare\_part'::character varying]::text[])),

warehouse\_id uuid NOT NULL,

unit\_of\_measure character varying NOT NULL,

current\_stock numeric DEFAULT 0,

minimum\_stock numeric DEFAULT 0,

maximum\_stock numeric,

reorder\_point numeric,

unit\_cost numeric,

average\_cost numeric,

total\_value numeric DEFAULT 0,

brand character varying,

model character varying,

specifications jsonb,

serial\_number character varying,

batch\_number character varying,

manufacture\_date date,

expiry\_date date,

warranty\_expiry\_date date,

storage\_requirements jsonb,

condition character varying DEFAULT 'good'::character varying CHECK (condition::text = ANY (ARRAY['new'::character varying, 'good'::character varying, 'fair'::character varying, 'poor'::character varying, 'damaged'::character varying]::text[])),

status character varying DEFAULT 'available'::character varying CHECK (status::text = ANY (ARRAY['available'::character varying, 'reserved'::character varying, 'in\_transit'::character varying, 'in\_use'::character varying, 'maintenance'::character varying, 'disposed'::character varying]::text[])),

last\_count\_date date,

last\_movement\_date date,

location\_in\_warehouse character varying,

notes text,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT inventory\_items\_pkey PRIMARY KEY (id),

CONSTRAINT inventory\_items\_warehouse\_id\_fkey FOREIGN KEY (warehouse\_id) REFERENCES public.warehouses(id),

CONSTRAINT inventory\_items\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.invoices (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

invoice\_number character varying NOT NULL UNIQUE,

project\_id uuid NOT NULL,

customer\_id uuid NOT NULL,

invoice\_type character varying CHECK (invoice\_type::text = ANY (ARRAY['down\_payment'::character varying, 'progress'::character varying, 'milestone'::character varying, 'final'::character varying, 'retention'::character varying, 'variation'::character varying, 'penalty'::character varying]::text[])),

invoice\_date date NOT NULL,

due\_date date NOT NULL,

currency character varying DEFAULT 'IDR'::character varying,

exchange\_rate numeric,

subtotal numeric NOT NULL,

tax\_percentage numeric DEFAULT 11,

tax\_amount numeric,

discount\_amount numeric DEFAULT 0,

total\_amount numeric NOT NULL,

paid\_amount numeric DEFAULT 0,

outstanding\_amount numeric DEFAULT 0,

status character varying DEFAULT 'draft'::character varying CHECK (status::text = ANY (ARRAY['draft'::character varying, 'sent'::character varying, 'overdue'::character varying, 'partial\_paid'::character varying, 'paid'::character varying, 'cancelled'::character varying, 'disputed'::character varying]::text[])),

payment\_terms character varying,

billing\_address text,

work\_completion\_percentage numeric,

milestone\_description text,

items jsonb NOT NULL,

attachments jsonb DEFAULT '[]'::jsonb,

payment\_schedule jsonb,

notes text,

sent\_date date,

paid\_date date,

overdue\_days integer DEFAULT 0,

created\_by uuid,

approved\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT invoices\_pkey PRIMARY KEY (id),

CONSTRAINT invoices\_project\_id\_fkey FOREIGN KEY (project\_id) REFERENCES public.projects(id),

CONSTRAINT invoices\_customer\_id\_fkey FOREIGN KEY (customer\_id) REFERENCES public.customers(id),

CONSTRAINT invoices\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id),

CONSTRAINT invoices\_approved\_by\_fkey FOREIGN KEY (approved\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.permits (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

project\_id uuid NOT NULL,

permit\_code character varying NOT NULL,

permit\_name character varying NOT NULL,

permit\_type character varying CHECK (permit\_type::text = ANY (ARRAY['pln'::character varying, 'esdm'::character varying, 'local\_government'::character varying, 'environmental'::character varying, 'building'::character varying, 'electrical'::character varying, 'land\_use'::character varying, 'other'::character varying]::text[])),

permit\_authority character varying NOT NULL,

permit\_number character varying,

application\_date date,

submission\_date date,

issue\_date date,

expiry\_date date,

status character varying DEFAULT 'not\_started'::character varying CHECK (status::text = ANY (ARRAY['not\_started'::character varying, 'in\_progress'::character varying, 'submitted'::character varying, 'under\_review'::character varying, 'approved'::character varying, 'rejected'::character varying, 'expired'::character varying, 'renewed'::character varying]::text[])),

priority character varying DEFAULT 'medium'::character varying CHECK (priority::text = ANY (ARRAY['low'::character varying, 'medium'::character varying, 'high'::character varying, 'critical'::character varying]::text[])),

responsible\_person\_id uuid,

consultant\_id uuid,

estimated\_cost numeric,

actual\_cost numeric,

processing\_time\_days integer,

requirements jsonb,

submitted\_documents jsonb DEFAULT '[]'::jsonb,

received\_documents jsonb DEFAULT '[]'::jsonb,

conditions jsonb,

restrictions jsonb,

renewal\_reminder\_days integer DEFAULT 90,

notes text,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT permits\_pkey PRIMARY KEY (id),

CONSTRAINT permits\_project\_id\_fkey FOREIGN KEY (project\_id) REFERENCES public.projects(id),

CONSTRAINT permits\_responsible\_person\_id\_fkey FOREIGN KEY (responsible\_person\_id) REFERENCES public.users\_profile(id),

CONSTRAINT permits\_consultant\_id\_fkey FOREIGN KEY (consultant\_id) REFERENCES public.users\_profile(id),

CONSTRAINT permits\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.projects (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

project\_code character varying NOT NULL UNIQUE,

project\_name character varying NOT NULL,

customer\_id uuid NOT NULL,

project\_manager\_id uuid NOT NULL,

project\_type character varying CHECK (project\_type::text = ANY (ARRAY['rooftop'::character varying, 'ground\_mounted'::character varying, 'floating'::character varying, 'hybrid'::character varying]::text[])),

capacity\_kw numeric NOT NULL,

location\_address text NOT NULL,

location\_city character varying,

location\_province character varying,

location\_coordinates point,

estimated\_cost numeric,

actual\_cost numeric,

start\_date date,

completion\_date date,

actual\_start\_date date,

actual\_completion\_date date,

status character varying DEFAULT 'planning'::character varying CHECK (status::text = ANY (ARRAY['planning'::character varying, 'design'::character varying, 'procurement'::character varying, 'construction'::character varying, 'commissioning'::character varying, 'operation'::character varying, 'completed'::character varying, 'cancelled'::character varying, 'on\_hold'::character varying]::text[])),

priority character varying DEFAULT 'medium'::character varying CHECK (priority::text = ANY (ARRAY['low'::character varying, 'medium'::character varying, 'high'::character varying, 'urgent'::character varying]::text[])),

progress\_percentage integer DEFAULT 0 CHECK (progress\_percentage >= 0 AND progress\_percentage <= 100),

contract\_number character varying,

contract\_value numeric,

contract\_date date,

description text,

technical\_specifications jsonb,

financial\_data jsonb,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT projects\_pkey PRIMARY KEY (id),

CONSTRAINT projects\_customer\_id\_fkey FOREIGN KEY (customer\_id) REFERENCES public.customers(id),

CONSTRAINT projects\_project\_manager\_id\_fkey FOREIGN KEY (project\_manager\_id) REFERENCES public.users\_profile(id),

CONSTRAINT projects\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.purchase\_orders (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

po\_code character varying NOT NULL UNIQUE,

pr\_id uuid,

vendor\_id uuid NOT NULL,

order\_date date NOT NULL,

expected\_delivery\_date date,

actual\_delivery\_date date,

status character varying DEFAULT 'draft'::character varying CHECK (status::text = ANY (ARRAY['draft'::character varying, 'sent'::character varying, 'confirmed'::character varying, 'partial\_delivered'::character varying, 'delivered'::character varying, 'cancelled'::character varying, 'disputed'::character varying]::text[])),

payment\_terms character varying,

delivery\_terms character varying,

currency character varying DEFAULT 'IDR'::character varying,

exchange\_rate numeric,

subtotal numeric NOT NULL,

tax\_percentage numeric DEFAULT 11,

tax\_amount numeric,

shipping\_cost numeric DEFAULT 0,

other\_costs numeric DEFAULT 0,

total\_amount numeric NOT NULL,

discount\_amount numeric DEFAULT 0,

final\_amount numeric NOT NULL,

items jsonb NOT NULL,

delivery\_address text,

billing\_address text,

notes text,

attachments jsonb DEFAULT '[]'::jsonb,

vendor\_reference character varying,

created\_by uuid,

approved\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT purchase\_orders\_pkey PRIMARY KEY (id),

CONSTRAINT purchase\_orders\_pr\_id\_fkey FOREIGN KEY (pr\_id) REFERENCES public.purchase\_requests(id),

CONSTRAINT purchase\_orders\_vendor\_id\_fkey FOREIGN KEY (vendor\_id) REFERENCES public.vendors(id),

CONSTRAINT purchase\_orders\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id),

CONSTRAINT purchase\_orders\_approved\_by\_fkey FOREIGN KEY (approved\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.purchase\_requests (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

pr\_code character varying NOT NULL UNIQUE,

project\_id uuid NOT NULL,

requester\_id uuid NOT NULL,

request\_date date NOT NULL,

required\_date date NOT NULL,

urgency\_level character varying DEFAULT 'normal'::character varying CHECK (urgency\_level::text = ANY (ARRAY['low'::character varying, 'normal'::character varying, 'high'::character varying, 'urgent'::character varying]::text[])),

purpose text NOT NULL,

status character varying DEFAULT 'draft'::character varying CHECK (status::text = ANY (ARRAY['draft'::character varying, 'submitted'::character varying, 'approved'::character varying, 'rejected'::character varying, 'processed'::character varying, 'cancelled'::character varying]::text[])),

approved\_by uuid,

approved\_date date,

rejection\_reason text,

items jsonb NOT NULL,

total\_estimated\_value numeric,

budget\_code character varying,

cost\_center character varying,

delivery\_address text,

special\_instructions text,

attachments jsonb DEFAULT '[]'::jsonb,

approval\_history jsonb DEFAULT '[]'::jsonb,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT purchase\_requests\_pkey PRIMARY KEY (id),

CONSTRAINT purchase\_requests\_approved\_by\_fkey FOREIGN KEY (approved\_by) REFERENCES public.users\_profile(id),

CONSTRAINT purchase\_requests\_project\_id\_fkey FOREIGN KEY (project\_id) REFERENCES public.projects(id),

CONSTRAINT purchase\_requests\_requester\_id\_fkey FOREIGN KEY (requester\_id) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.sales\_leads (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

lead\_code character varying NOT NULL UNIQUE,

company\_name character varying NOT NULL,

pic\_name character varying NOT NULL,

pic\_phone character varying NOT NULL,

pic\_email character varying,

lead\_source character varying CHECK (lead\_source::text = ANY (ARRAY['website'::character varying, 'referral'::character varying, 'cold\_call'::character varying, 'email'::character varying, 'social\_media'::character varying, 'exhibition'::character varying, 'partner'::character varying]::text[])),

lead\_status character varying DEFAULT 'new'::character varying CHECK (lead\_status::text = ANY (ARRAY['new'::character varying, 'contacted'::character varying, 'qualified'::character varying, 'proposal'::character varying, 'negotiation'::character varying, 'won'::character varying, 'lost'::character varying, 'dead'::character varying]::text[])),

pipeline\_stage character varying DEFAULT 'prospecting'::character varying CHECK (pipeline\_stage::text = ANY (ARRAY['prospecting'::character varying, 'qualification'::character varying, 'needs\_analysis'::character varying, 'value\_proposition'::character varying, 'proposal'::character varying, 'negotiation'::character varying, 'closing'::character varying]::text[])),

estimated\_value numeric,

probability\_percentage integer DEFAULT 0 CHECK (probability\_percentage >= 0 AND probability\_percentage <= 100),

expected\_close\_date date,

location\_address text,

capacity\_kw\_estimate numeric,

project\_type character varying CHECK (project\_type::text = ANY (ARRAY['rooftop'::character varying, 'ground\_mounted'::character varying, 'floating'::character varying, 'hybrid'::character varying, 'unknown'::character varying]::text[])),

assigned\_sales\_id uuid,

next\_follow\_up\_date date,

notes text,

activities jsonb DEFAULT '[]'::jsonb,

converted\_to\_project boolean DEFAULT false,

converted\_project\_id uuid,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT sales\_leads\_pkey PRIMARY KEY (id),

CONSTRAINT sales\_leads\_assigned\_sales\_id\_fkey FOREIGN KEY (assigned\_sales\_id) REFERENCES public.users\_profile(id),

CONSTRAINT sales\_leads\_converted\_project\_id\_fkey FOREIGN KEY (converted\_project\_id) REFERENCES public.projects(id),

CONSTRAINT sales\_leads\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.tasks (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

project\_id uuid NOT NULL,

task\_code character varying NOT NULL,

task\_name character varying NOT NULL,

description text,

assignee\_id uuid,

reporter\_id uuid,

task\_type character varying CHECK (task\_type::text = ANY (ARRAY['design'::character varying, 'procurement'::character varying, 'construction'::character varying, 'testing'::character varying, 'documentation'::character varying, 'meeting'::character varying, 'inspection'::character varying]::text[])),

priority character varying DEFAULT 'medium'::character varying CHECK (priority::text = ANY (ARRAY['low'::character varying, 'medium'::character varying, 'high'::character varying, 'urgent'::character varying]::text[])),

status character varying DEFAULT 'todo'::character varying CHECK (status::text = ANY (ARRAY['todo'::character varying, 'in\_progress'::character varying, 'review'::character varying, 'done'::character varying, 'blocked'::character varying, 'cancelled'::character varying]::text[])),

estimated\_hours integer,

actual\_hours integer,

start\_date date,

due\_date date,

completion\_date date,

progress\_percentage integer DEFAULT 0 CHECK (progress\_percentage >= 0 AND progress\_percentage <= 100),

dependencies ARRAY DEFAULT '{}'::uuid[],

attachments jsonb DEFAULT '[]'::jsonb,

comments jsonb DEFAULT '[]'::jsonb,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT tasks\_pkey PRIMARY KEY (id),

CONSTRAINT tasks\_project\_id\_fkey FOREIGN KEY (project\_id) REFERENCES public.projects(id),

CONSTRAINT tasks\_assignee\_id\_fkey FOREIGN KEY (assignee\_id) REFERENCES public.users\_profile(id),

CONSTRAINT tasks\_reporter\_id\_fkey FOREIGN KEY (reporter\_id) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.users\_profile (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

auth\_user\_id uuid NOT NULL,

role character varying NOT NULL CHECK (role::text = ANY (ARRAY['admin'::character varying, 'project\_manager'::character varying, 'engineer'::character varying, 'sales'::character varying, 'finance'::character varying, 'procurement'::character varying, 'warehouse'::character varying]::text[])),

division character varying NOT NULL CHECK (division::text = ANY (ARRAY['management'::character varying, 'engineering'::character varying, 'sales'::character varying, 'finance'::character varying, 'procurement'::character varying, 'warehouse'::character varying, 'operations'::character varying]::text[])),

name character varying NOT NULL,

title character varying,

email character varying NOT NULL,

phone character varying,

avatar\_url text,

is\_active boolean DEFAULT true,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT users\_profile\_pkey PRIMARY KEY (id),

CONSTRAINT users\_profile\_auth\_user\_id\_fkey FOREIGN KEY (auth\_user\_id) REFERENCES auth.users(id)

);

CREATE TABLE public.vendors (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

vendor\_code character varying NOT NULL UNIQUE,

company\_name character varying NOT NULL,

vendor\_type character varying CHECK (vendor\_type::text = ANY (ARRAY['solar\_panel'::character varying, 'inverter'::character varying, 'structure'::character varying, 'cable'::character varying, 'transformer'::character varying, 'battery'::character varying, 'monitoring'::character varying, 'balance\_of\_system'::character varying, 'service'::character varying]::text[])),

legal\_name character varying,

business\_license\_number character varying,

tax\_id character varying,

address text NOT NULL,

city character varying,

province character varying,

postal\_code character varying,

country character varying DEFAULT 'Indonesia'::character varying,

pic\_name character varying NOT NULL,

pic\_title character varying,

pic\_phone character varying NOT NULL,

pic\_email character varying,

website character varying,

payment\_terms character varying,

delivery\_terms character varying,

warranty\_period\_months integer,

certifications jsonb,

product\_catalogue jsonb,

price\_list jsonb,

rating numeric CHECK (rating >= 0::numeric AND rating <= 5::numeric),

status character varying DEFAULT 'active'::character varying CHECK (status::text = ANY (ARRAY['active'::character varying, 'inactive'::character varying, 'blacklisted'::character varying, 'under\_review'::character varying]::text[])),

notes text,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT vendors\_pkey PRIMARY KEY (id),

CONSTRAINT vendors\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);

CREATE TABLE public.warehouses (

id uuid NOT NULL DEFAULT uuid\_generate\_v4(),

warehouse\_code character varying NOT NULL UNIQUE,

warehouse\_name character varying NOT NULL,

warehouse\_type character varying CHECK (warehouse\_type::text = ANY (ARRAY['main'::character varying, 'site'::character varying, 'temporary'::character varying, 'vendor'::character varying, 'partner'::character varying]::text[])),

address text NOT NULL,

city character varying,

province character varying,

postal\_code character varying,

country character varying DEFAULT 'Indonesia'::character varying,

coordinates point,

contact\_person character varying,

contact\_phone character varying,

contact\_email character varying,

capacity\_sqm numeric,

used\_capacity\_sqm numeric DEFAULT 0,

operating\_hours character varying,

security\_level character varying CHECK (security\_level::text = ANY (ARRAY['low'::character varying, 'medium'::character varying, 'high'::character varying, 'maximum'::character varying]::text[])),

facilities jsonb,

storage\_conditions jsonb,

status character varying DEFAULT 'active'::character varying CHECK (status::text = ANY (ARRAY['active'::character varying, 'inactive'::character varying, 'maintenance'::character varying, 'closed'::character varying]::text[])),

manager\_id uuid,

created\_by uuid,

created\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

updated\_at timestamp with time zone DEFAULT CURRENT\_TIMESTAMP,

CONSTRAINT warehouses\_pkey PRIMARY KEY (id),

CONSTRAINT warehouses\_manager\_id\_fkey FOREIGN KEY (manager\_id) REFERENCES public.users\_profile(id),

CONSTRAINT warehouses\_created\_by\_fkey FOREIGN KEY (created\_by) REFERENCES public.users\_profile(id)

);
